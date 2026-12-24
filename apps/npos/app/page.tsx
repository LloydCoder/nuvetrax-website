import { notFound } from 'next/navigation'

/**
 * Deliberately closed until authentication, MFA, authorisation, audit,
 * database and deployment controls are implemented and accepted.
 */
export default function NposHomePage(): never {
  notFound()
}
