const Card = ({ children }) => {
  return (
    <div
      style={{ border: "1px solid gray", padding: "16px", borderRadius: "8px" }}
    >
      <h2>Ini judul dari componen Card</h2>
      {children}
    </div>
  );
};

export default Card;
