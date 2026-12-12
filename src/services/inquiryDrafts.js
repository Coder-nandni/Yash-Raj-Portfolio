export function formatInquiryMessage(inquiry) {
  return [
    'Portfolio project inquiry',
    '',
    `Full name: ${inquiry.fullName}`,
    `Company / brand: ${inquiry.companyName || 'Not provided'}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone || 'Not provided'}`,
    `Inquiry type: ${inquiry.inquiryType}`,
    '',
    'Project details:',
    inquiry.message,
  ].join('\n')
}

export function buildWhatsAppDraftUrl(inquiry, whatsappUrl) {
  const url = new URL(whatsappUrl)
  url.searchParams.set('text', formatInquiryMessage(inquiry))
  return url.toString()
}

export function buildEmailDraftUrl(inquiry, email) {
  const subject = `Project inquiry: ${inquiry.inquiryType}`
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formatInquiryMessage(inquiry))}`
}
