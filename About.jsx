import { Link } from 'react-router-dom';
import { config } from '../config';
export default function About() {
  return (
    <div className="container section narrow prose">
      <h1>About {config.name}</h1>
      <p>{config.name} supplies robotics, electronics and embedded system components, with students and project builders in {config.city} in mind.</p>
      <h2>Why we exist</h2>
      <p>A project often stalls because one small part is hard to find or costs more than a student budget allows. We aim to keep useful components affordable and easy to discover.</p>
      <h2>Who we serve</h2>
      <ul><li>Engineering and diploma students, including final-year project teams</li><li>Robotics, IoT and embedded systems developers</li><li>Hobbyists and hackathon participants</li></ul>
      <h2>Where we are</h2>
      <p>We are based in {config.address}, {config.city}, {config.region}, and plan to reach more cities over time.</p>
      <Link className="btn btn-primary" to="/products">Explore Products</Link>
    </div>
  );
}
