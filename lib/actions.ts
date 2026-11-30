'use server'
import { z } from "zod";
import { sql } from "@vercel/postgres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth, signIn } from '@/auth';
import { AuthError } from 'next-auth';

const currentYear = new Date().getFullYear();

// 1. Defining the validation rules for incoming form inputs
const CreateProjectSchema = z.object({
  title: z.string().trim().min(3, 'Title must be at least 3 characters.'),
  description: z.string().trim().min(20, 'Description must be at least 20 characters.'),
  type: z.enum(['school', 'opensource']),
  technologies: z.string().trim().min(2, 'Add at least one technology.'),
  year_completed: z.coerce
    .number()
    .int('Year must be a whole number.')
    .gte(2000, 'Year must be 2000 or later.')
    .lte(currentYear, `Year cannot be greater than ${currentYear}.`),
  link: z.string().trim().optional(),
});

const EditProjectSchema = CreateProjectSchema.omit({ year_completed: true }).extend({
  year_completed: z.coerce
    .number()
    .int('Year must be a whole number.')
    .gte(2000, 'Year must be 2000 or later.')
    .lte(currentYear, `Year cannot be greater than ${currentYear}.`)
    .optional(),
});

export type State = {
  errors?: {
    title?: string[];
    description?: string[];
    type?: string[];
    technologies?: string[];
    year_completed?: string[];
    link?: string[];
  };
  message?: string | null;
  values?: {
    title?: string;
    description?: string;
    type?: string;
    technologies?: string;
    year_completed?: string;
    link?: string;
  };
};

// Helper to turn word like "React, Next.js, Tailwind" into ['React', 'Next.js', 'Tailwind']
function parseTechnologies(techString: string): string[] {
  return techString
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

//Wk05:Adding Protected Server Action through a requireOwnerSession()
// helper and call await requireOwnerSession(); at the very top of
// createProject, updateProject, and deleteProject.

// 1. Helper Function to call session
async function requireOwnerSession() {
  const session = await auth();
  if (!session?.user) {
    throw new Error('Not authenticated. Please sign in as the portfolio owner.');
  }
  return session;
}

//2. Adding the authenticate Server Action for the login form:
export async function authenticate(
  prevState: string | undefined,
  formData: FormData
) {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/dashboard/projects',
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid email or password.';
        default:
          return 'Something went wrong while signing in.';
      }
    }
    throw error; // Re-throw so Next.js completes the redirect
  }
}

// 2.CREATING a new project with useActionState + Zod field errors
export async function createProject(prevState: State, formData: FormData): Promise<State> {
  await requireOwnerSession();
  //translate raw input text into usable code structure
    const rawValues = {
    title: String(formData.get('title') ?? ''),
    description: String(formData.get('description') ?? ''),
    type: String(formData.get('type') ?? 'school'),
    technologies: String(formData.get('technologies') ?? ''),
    year_completed: String(formData.get('year_completed') ?? ''),
    link: String(formData.get('link') ?? ''),
  };
  const validatedFields = CreateProjectSchema.safeParse({
    ...rawValues,
    link: rawValues.link || undefined,
  });

  //error handling if not correct
  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing or invalid fields. Failed to create project.',
      values:rawValues,
    };
  }
  //proceed to format properly with my helper funtion
  const { title, description, type, technologies, year_completed, link } = validatedFields.data;
  const techArray = parseTechnologies(technologies);
  const cleanLink = link && link.length > 0 ? link : null;

  //Adding trycatch block to handle error.
  try { 
    await sql`
    INSERT INTO projects (title, description, type, technologies, year_completed, link)
    VALUES (${title}, ${description}, ${type}, ${techArray as unknown as string}, ${year_completed}, ${cleanLink})
  `;
  }
  catch (error) { 
    console.error('Database Error creating project:', error);
    return {
      message: 'Database Error: Failed to create project. Please try again later',
      values: rawValues,
    };
  }

  //terminate old page copy and render a new one.
  revalidatePath('/dashboard/projects');
  revalidatePath('/projects');
  revalidatePath('/projects/school');
  revalidatePath('/projects/opensource');
  redirect('/dashboard/projects');
}

// 3. UPDATE an existing project by ID
export async function updateProject(id: number, formData: FormData) {
  await requireOwnerSession();
  
  //translate raw input text into usable code structure
    const parsed = EditProjectSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    type: formData.get('type'),
    technologies: formData.get('technologies'),
    link: formData.get('link') || undefined,
  });
  //error handling if not correct 
  if (!parsed.success) {
    throw new Error('Invalid project input. Please check all fields.');
  }
  //proceed to format properly with my helper funtion
  const { title, description, type, technologies, link } = parsed.data;
  const techArray = parseTechnologies(technologies);
  const cleanLink = link && link.length > 0 ? link : null;
  //Now put it into the database
  try {
    await sql`
    UPDATE projects
    SET
      title = ${title},
      description = ${description},
      type = ${type},
      technologies = ${techArray as unknown as string},
      link = ${cleanLink}
    WHERE id = ${id}
  `;
  } catch (error) {
    console.error('Database Error updating project:', error);
    throw new Error('Failed to update project. Please try again later.');
  }

  //terminate old page copy and render a new one.
  revalidatePath('/dashboard/projects');
  revalidatePath('/projects');
  revalidatePath('/projects/school');
  revalidatePath('/projects/opensource');
  redirect('/dashboard/projects');
}

// 4. DELETE a single project by ID
export async function deleteProject(id: number) {
  await requireOwnerSession();

  try {
    await sql`DELETE FROM projects WHERE id = ${id}`;
  } catch (error) {
    console.error('Database Error deleting project:', error);
    throw new Error('Failed to delete project. Please try again later.');
  }
  //terminate old page copy and render a new one.
  revalidatePath('/dashboard/projects');
  revalidatePath('/projects');
  revalidatePath('/projects/school');
  revalidatePath('/projects/opensource');
  redirect('/dashboard/projects');
}

