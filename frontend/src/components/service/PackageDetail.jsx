function PackageDetail({ title, text, highlight }) {
  return (
    <div>
      <h4
        className={`text-lg font-heading mb-2 ${
          highlight ? "text-accent" : ""
        }`}
      >
        {title}
      </h4>
      <p>{text}</p>
    </div>
  );
}
export default PackageDetail;