import "server-only" 

import { redirect } from "next/navigation"
import { createClient } from "./supabase/server"

export async function requireUser() {
    const supabase = await createClient()
    const { data } = await supabase.auth.getClaims()

    if (!data?.claims) {
        redirect("/login")
    }

    return data.claims
}