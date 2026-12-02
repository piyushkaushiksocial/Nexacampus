/**
 * Official Nex Campus Student Counseling Desk Configuration
 */

export const COUNSELOR_CONTACT = {
  label: "Talk to our counselors",
  role: "Student Counseling Team",
  whatsappBaseUrl: "https://wa.me/918825216881",
  getWhatsAppUrl: (message: string) => `https://wa.me/918825216881?text=${encodeURIComponent(message)}`,
};
