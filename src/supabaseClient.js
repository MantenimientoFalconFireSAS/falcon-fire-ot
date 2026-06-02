import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://cwnzftmhtfugbzbdkrww.supabase.co'
const supabaseKey = 'sb_publishable_NZLeGIicWdsV3GgZ7ZDiRg_CJdE0uUL'

export const supabase = createClient(supabaseUrl, supabaseKey)