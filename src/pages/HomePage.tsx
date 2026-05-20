const HomePage = () => (
  <section>
    <h1 className={"text-center "}>Береговский консервный завод</h1>
    <p className="text-blue-400 text-center">Tailwind успешно работает!</p>

    <button
      onClick={() => {
        throw new Error("Test glitch");
      }}
    >
      click
    </button>
  </section>
);

export default HomePage;
