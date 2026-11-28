import { roomOptions } from "./data";
import { todayIso } from "./utils";

export type InquiryValues = {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  room: string;
  specialRequests: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryValues | "form", string>>;

export const emptyInquiry: InquiryValues = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  checkIn: "",
  checkOut: "",
  adults: "2",
  children: "0",
  room: "",
  specialRequests: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;
const roomValues = new Set<string>(roomOptions.map((option) => option.value));

export function isIsoDate(value: string): boolean {
  if (!isoDatePattern.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

export function validateInquiry(
  values: InquiryValues,
  options: { today?: string } = {},
): InquiryErrors {
  const errors: InquiryErrors = {};
  const today = options.today ?? todayIso();

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = "Please enter your full name.";
  } else if (fullName.length < 2) {
    errors.fullName = "Please enter at least two characters.";
  } else if (fullName.length > 80) {
    errors.fullName = "Please keep your name under 80 characters.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, "");
  if (!phone) {
    errors.phone = "Please enter a phone number.";
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Please enter a valid phone number with country code.";
  }

  const country = values.country.trim();
  if (!country) {
    errors.country = "Please tell us where you are travelling from.";
  } else if (country.length < 2) {
    errors.country = "Please enter a valid country.";
  } else if (country.length > 60) {
    errors.country = "Please keep the country name under 60 characters.";
  }

  if (!values.checkIn) {
    errors.checkIn = "Please select your arrival date.";
  } else if (!isIsoDate(values.checkIn)) {
    errors.checkIn = "Please enter a valid arrival date.";
  } else if (values.checkIn < today) {
    errors.checkIn = "Arrival cannot be in the past.";
  }

  if (!values.checkOut) {
    errors.checkOut = "Please select your departure date.";
  } else if (!isIsoDate(values.checkOut)) {
    errors.checkOut = "Please enter a valid departure date.";
  } else if (isIsoDate(values.checkIn) && values.checkOut <= values.checkIn) {
    errors.checkOut = "Departure must be after arrival.";
  }

  const adults = Number(values.adults);
  if (!Number.isInteger(adults) || adults < 1 || adults > 12) {
    errors.adults = "Please choose between 1 and 12 adults.";
  }

  const children = Number(values.children);
  if (!Number.isInteger(children) || children < 0 || children > 10) {
    errors.children = "Please choose between 0 and 10 children.";
  }

  if (!values.room) {
    errors.room = "Please choose a preferred suite.";
  } else if (!roomValues.has(values.room)) {
    errors.room = "Please choose a valid suite.";
  }

  if (values.specialRequests.length > 1000) {
    errors.specialRequests =
      "Please keep special requests under 1000 characters.";
  }

  return errors;
}

export type ContactValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues | "form", string>>;

export const emptyContact: ContactValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  const name = values.name.trim();
  if (!name) errors.name = "Please enter your name.";
  else if (name.length < 2) errors.name = "Please enter at least two characters.";
  else if (name.length > 80) errors.name = "Please keep your name under 80 characters.";

  const email = values.email.trim();
  if (!email) errors.email = "Please enter your email address.";
  else if (!emailPattern.test(email))
    errors.email = "Please enter a valid email address.";

  const phoneDigits = values.phone.replace(/\D/g, "");
  if (values.phone.trim() && (phoneDigits.length < 7 || phoneDigits.length > 15)) {
    errors.phone = "Please enter a valid phone number.";
  }

  const message = values.message.trim();
  if (!message) errors.message = "Please tell us how we can help.";
  else if (message.length < 10)
    errors.message = "Please share a little more detail (at least 10 characters).";
  else if (message.length > 2000)
    errors.message = "Please keep your message under 2000 characters.";

  return errors;
}

export function isValidEmail(value: string): boolean {
  return emailPattern.test(value.trim());
}
