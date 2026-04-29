import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://kvdgfsuohhtvwuedggum.supabase.co"
const supabaseKey = "sb_publishable_87s3_cBoFzdeMn7GMYcWrQ_dMC4X7jR"

export const supabase = createClient(supabaseUrl, supabaseKey)