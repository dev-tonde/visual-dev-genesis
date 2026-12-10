export const ENQUIRY_TOPICS = [
  {
    value: 'job',
    label: 'A job opportunity',
    message: 'I’d like to discuss a job opportunity with you.',
  },
  {
    value: 'development',
    label: 'A front-end development project',
    message: 'I’d like to talk about a front-end project.',
  },
  {
    value: 'consultancy',
    label: 'Technical consultancy or a code review',
    message: 'I’m looking for technical advice or a code review.',
  },
  {
    value: 'leadership',
    label: 'Project management or team leadership',
    message: 'I’d like to discuss project management or team leadership.',
  },
  { value: 'other', label: 'Something else', message: 'I’d like to get in touch.' },
] as const;

export const isWhatsAppNumber = (number: string) => /^[1-9]\d{6,14}$/.test(number);

export const getWhatsAppDraftUrl = (number: string, name: string, topic: string) => {
  const firstName = name.trim().split(/\s+/u)[0];
  const enquiry = ENQUIRY_TOPICS.find((option) => option.value === topic);

  if (!isWhatsAppNumber(number) || !firstName || !enquiry) {
    return null;
  }

  const message = `Hi Tonderai, I’m ${firstName}. ${enquiry.message}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

export type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number]['value'];

export const getEnquiryHref = (topic: EnquiryTopic) =>
  `/?${new URLSearchParams({ topic })}#contact`;

export const getEnquiryTopic = (search: string, hash: string): EnquiryTopic | '' => {
  const topic = hash === '#contact' ? new URLSearchParams(search).get('topic') : null;
  return ENQUIRY_TOPICS.find((option) => option.value === topic)?.value ?? '';
};
