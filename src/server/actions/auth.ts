'use server'

import { createServiceClient } from '@/lib/supabase/server'

export async function upsertUserByEmail(
  email: string,
  password: string
): Promise<{ existed: boolean }> {
  const supabase = await createServiceClient()
  const normalizedEmail = email.trim().toLowerCase()

  // Find existing user by email
  let existingUserId: string | null = null
  let page = 1
  const perPage = 200

  while (true) {
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage,
    })
    if (error) throw new Error(error.message)

    const match = data.users.find(
      (u) => u.email?.toLowerCase() === normalizedEmail
    )
    if (match) {
      existingUserId = match.id
      break
    }
    if (data.users.length < perPage) break
    page += 1
  }

  if (existingUserId) {
    const { error } = await supabase.auth.admin.updateUserById(existingUserId, {
      password,
      email_confirm: true,
    })
    if (error) throw new Error(error.message)
    return { existed: true }
  }

  const { error } = await supabase.auth.admin.createUser({
    email: normalizedEmail,
    password,
    email_confirm: true,
  })
  if (error) throw new Error(error.message)
  return { existed: false }
}
