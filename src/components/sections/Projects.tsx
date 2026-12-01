import SplitTitle from '../SplitTitle';
import Nexus from './Nexus';
import Restaurant from './Restaurant';

export default function Projects() {
  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <SplitTitle id="projects-title" lines={['SELECTED', 'ENGINEERING', 'WORKS']} />
      <Nexus />
      <Restaurant />
    </section>
  );
}
