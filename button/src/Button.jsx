const Button = (props) => {
  const color = {
    primary: "#205BF3",
    secondary: "#478DF5",
  };
  const shape = {
    hard: "0px",
    smooth: "5px",
    circle: "10px",
  };
  return (
    <button
      style={{
        color: "white",
        padding: "10px 45px",
        border: "none",
        backgroundColor: color[props.color],
        borderRadius: shape[props.shape],
      }}
    >
      Button
    </button>
  );
};

export default Button;
