export default function ConceptNote({
  text = "Photograph of the students' scale model of SEED.",
  className = "",
}) {
  return <p className={`note mt-3 text-forest/40 ${className}`}>{text}</p>;
}