import '../styles/Home.css';

function Home() {
  return (
    <div className="home">
      <h1>Thomas's Company Tracker</h1>
      <h3>Purpose</h3>
      <p>The purpose of the website is to track the companies that I am interested in, am applying to, or have already applied to.</p>
      <p>This also serves as a great opportunity to relearn React, Node.js, and PostgreSQL and bring them together to create a cool side project!</p>
      <h3>Developer Stack</h3>
      <ul>
        <li>React (frontend)</li>
        <li>Node.js / Express (backend)</li>
        <li>Supabase (PostgreSQL cloud database)</li>
      </ul>
      <h3>Features</h3>
      <ul>
        <li>Various pages to compartmentalize functionality</li>
        <li>View entire database table and sort/filter from given options</li>
        <li>Add or remove a company from the table</li>
        <li>View company application statuses with visual tables/charts to easily grasp wholistic statistics</li>
      </ul>
    </div>
  );
}
export default Home;