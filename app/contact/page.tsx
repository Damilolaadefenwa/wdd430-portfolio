import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch regarding web development and design projects.',
};

export default function Contact() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12 w-full grow">
      <section className="grid gap-8 md:grid-cols-[0.75fr_1.25fr]">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50">Contact Me</h1>
          <p className="mt-4 text-gray-700 dark:text-gray-200">
            Have a project, question, or opportunity? Send me a message and I will get back to you shortly.
          </p>
          <a
            href="mailto:dadefenwa@byupathway.org"
            className="mt-6 inline-block font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400"
          >
            dadefenwa@byupathway.org
          </a>
        </div>

        <ContactForm />
      </section>
    </main>
  );
}