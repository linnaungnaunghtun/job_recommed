import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";

function Page() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    async function getCourses() {
      const { data: couses } = await supabase.from("courses").select("*");

      if (couses.length > 1) {
        setCourses(couses);
      }
    }

    getCourses();
  }, []);
  console.log(courses);

  return (
    <div>
      {courses.map((course) => (
        <li key={course}>{course}</li>
      ))}
    </div>
  );
}
export default Page;
