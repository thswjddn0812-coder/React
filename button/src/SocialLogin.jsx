const SocialLogin = (props) => {
  const color = {
    first: "#1877F2",
    second: "#000000",
    third: "#EA4C89",
    Fours: "#9146ff",
  };

  const icon = {
    FaceBook: "Facebook",
    Apple: "Apple",
    Dribbble: "Dribbble",
    Twitch: "Twitch",
  };
  const logo = {
    FaceBook: "ri-facebook-line",
    Apple: "ri-apple-line",
    Dribbble: "ri-dribbble-fill",
    Twitch: "ri-twitch-fill",
  };
  const width = {
    FaceBook: "150px",
    Apple: "120px",
    Dribbble: "140px",
    Twitch: "130px",
  };
  return (
    <span
      style={{
        backgroundColor: color[props.color],
        color: "white",
        height: "20px",
        padding: "10px 0px",
        borderRadius: "5px",
        width: width[props.width],
        fontSize: "13px",
        paddingLeft: "10px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <i className={logo[props.logo]}></i> Login via {icon[props.icon]}
    </span>
  );
};
export default SocialLogin;
