import SocialLogin from "./SocialLogin";
function App() {
  return (
    <>
      <section
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
        <SocialLogin
          color="first"
          icon="FaceBook"
          logo="FaceBook"
          width="FaceBook"
        ></SocialLogin>
        <SocialLogin
          color="second"
          icon="Apple"
          logo="Apple"
          width="Apple"
        ></SocialLogin>
        <SocialLogin
          color="third"
          icon="Dribbble"
          logo="Dribbble"
          width="Dribbble"
        ></SocialLogin>
        <SocialLogin
          color="Fours"
          icon="Twitch"
          logo="Twitch"
          width="Twitch"
        ></SocialLogin>
      </section>
    </>
  );
}

export default App;
