export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 py-10 px-4"> 
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-8">
    <header className="text-center border-b-2 border-gray-200 mb-6">
      <h1 className="text-3xl font-bold text-gray-800">Kaylee Harris</h1>
      <p className="text-gray-600 mt-2">
        Palm Harbor, FL | (727) 200-0962 | kayleeharris@usf.edu
      </p>
    </header>
    
    <section className="mt-6">
      <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-800 mb-2">
        Summary
      </h2>
      <p className="text-gray-700 leading-7">
        Motivated Business Analytics and Information Systems student at the
            University of South Florida with experience in customer service,
            teamwork, and technology-based coursework. Seeking opportunities to
            grow professionally and apply problem-solving, communication, and
            technical skills in a business or IT environment.
      </p>
    </section>
    
    <section className="mt-6">
      <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-800 mb-2">
        Education
      </h2>
      <p className="font-semibold text-gray-700">
        University of South Florida, Tampa, FL
      </p>
      <p className="text-gray-700">
        Bachelor of Science in Business Analytics and Information Systems
        </p>
        <p className="text-sm text-gray-500">Expected Graduation: jan 2027</p>
    </section>

    <section className="mt-6">
      <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-800 mb-2">
        Experience
      </h2>

      <div className="mb-4">
        <h3 className="font-semibold text-gray-800">
          Hollister, Brand Representative
          </h3>
          <p className="text-sm text-gray-500">May 2023 - present</p>
          <ul className="list-disc pl-5 mt-2 text-gray-700 space-y-1">
            <li>Provide excellent customer service by assisting customers with product selection, answering questions, and resolving issues in a timely manner.</li>
            <li>Maintain a clean and organized store environment to enhance the shopping experience.</li>
            <li>Collaborate with team members to achieve sales goals and ensure customer satisfaction.</li>
          </ul>
      </div>
    </section>

    <section className="mt-6">
      <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-800 mb-2">
        Skills
      </h2>
      <p className="text-gray-700">
          Microsoft Excel, Tableau, HTML, CSS, JavaScript, Communication,
            Customer Service, Teamwork, Problem-Solving
      </p>
    </section>
  </div>
</main>
  )
} 