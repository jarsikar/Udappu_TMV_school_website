import { defineField, defineType } from 'sanity';

export const contactMessageType = defineType({
  name: 'contactMessage',
  title: 'Contact Messages • தொடர்புச் செய்திகள்',
  type: 'document',
  fields: [
    defineField({
      name: 'fullName',
      title: 'Full Name (முழுப் பெயர்)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone Number (தொலைபேசி எண்)',
      type: 'string',
    }),
    defineField({
      name: 'email',
      title: 'Email Address (மின்னஞ்சல்)',
      type: 'string',
    }),
    defineField({
      name: 'subject',
      title: 'Subject of Inquiry (விடயம்)',
      type: 'string',
    }),
    defineField({
      name: 'message',
      title: 'Message (செய்தி / விபரம்)',
      type: 'text',
      rows: 6,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'status',
      title: 'Status (நிலை)',
      type: 'string',
      options: {
        list: [
          { title: 'New (புதியது)', value: 'new' },
          { title: 'Reviewed (பார்க்கப்பட்டது)', value: 'reviewed' },
          { title: 'Replied (பதிலளிக்கப்பட்டது)', value: 'replied' },
        ],
        layout: 'radio',
      },
      initialValue: 'new',
    }),
    defineField({
      name: 'submittedAt',
      title: 'Submitted At (அனுப்பப்பட்ட நேரம்)',
      type: 'datetime',
      readOnly: true,
    }),
  ],
  orderings: [
    {
      title: 'Newest First (புதியவை முதலில்)',
      name: 'submittedAtDesc',
      by: [{ field: 'submittedAt', direction: 'desc' }],
    },
  ],
  preview: {
    select: {
      fullName: 'fullName',
      subject: 'subject',
      status: 'status',
      phone: 'phone',
      email: 'email',
      submittedAt: 'submittedAt',
    },
    prepare({ fullName, subject, status, phone, email, submittedAt }) {
      const statusLabel =
        status === 'replied'
          ? '✅ Replied'
          : status === 'reviewed'
          ? '👀 Reviewed'
          : '🔴 New';

      const contact = [phone, email].filter(Boolean).join(' • ');
      const dateStr = submittedAt ? new Date(submittedAt).toLocaleDateString() : '';

      return {
        title: `${fullName || 'Anonymous'} — ${subject || 'General Inquiry'}`,
        subtitle: `[${statusLabel}] ${contact ? `${contact} ` : ''}${dateStr ? `(${dateStr})` : ''}`,
      };
    },
  },
});
