import Reveal from '../components/Reveal'
import Section from '../components/Section'
import SectionHeading from '../components/SectionHeading'
import Specializations from '../components/Specializations'

export default function Skills() {
  return (
    <div className="page-transition">
      <Section id="skills-hero">
        <Reveal>
          <SectionHeading
            eyebrow="TECHNICAL SPECIALIZATIONS"
            code="02"
            title={<>Technical <span className="gradient-text">specializations</span></>}
            description="Development technologies and AI integration tools, organized by area."
          />
        </Reveal>
        <Specializations delay={0} showHeading={false} />
      </Section>
    </div>
  )
}
