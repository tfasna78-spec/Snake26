import { createClient } from '@supabase/supabase-js';
export const supabase = createClient('https://lqfsgnifdftbhmkypgxx.supabase.co','sb_publishable_073xo1zSvy7-sN56v65G5w__vzefF0f',{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
export async function getCurrentUser(){const {data}=await supabase.auth.getUser();return data.user||null}
export async function register(email,password,username){const {data,error}=await supabase.auth.signUp({email,password,options:{data:{username}}});if(error)throw error;return data}
export async function login(email,password){const {data,error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;return data}
export async function logout(){const {error}=await supabase.auth.signOut();if(error)throw error}
export async function saveScore(score){const user=await getCurrentUser();if(!user) return false;const username=user.user_metadata?.username||user.email?.split('@')[0]||'Player';const {error}=await supabase.from('scores').insert({user_id:user.id,username,score});if(error)throw error;return true}
export async function getLeaderboard(){const {data,error}=await supabase.from('leaderboard').select('*').order('best_score',{ascending:false}).limit(10);if(error)throw error;return data||[]}
export async function deleteAccount(){const {error}=await supabase.functions.invoke('delete-account',{method:'POST'});if(error)throw error;await supabase.auth.signOut();}
