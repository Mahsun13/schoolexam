const supabaseUrl = 'https://rwcddmnrazsfjrruyjrg.supabase.co';
const supabaseKey = 'sb_secret_u3Qyoxd1-UDY4wxgt2vZ9w_S0BH6eNp';

async function testQuery() {
  const url = `${supabaseUrl}/rest/v1/reviews?select=grade,comment,reviewed_at,reviewer:users!reviews_reviewer_id_fkey(full_name),submission:submissions(subject:subjects(id,name),student:students(full_name,class:classes(name),student_groups(group:groups(name,subject_id))))&limit=1`;
  const res = await fetch(url, {
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`
    }
  });
  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}
testQuery();
