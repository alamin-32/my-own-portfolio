import { Link } from "react-router";

const About = () => {
  return (
    <div className="mx-80 h-80vh">
      <h1>INFORMATION</h1>
      <h1 className="text-3xl font-bold mt-2 mb-10">ABOUT ME</h1>
      <div className="flex">
        <div>
          <img
            src="https://webredox.net/demo/wp/addo/demo1/wp-content/uploads/sites/5/2023/02/about.jpg"
            alt="me"
          />
        </div>
        <div className="ml-12">
          <p>About Me</p>
          <h4 className="text-2xl font-semibold mt-2">
            I'm Adam Dornan & Web Developer
          </h4>
          <p className="mt-5">
            Hi, My name is Adam Dornan. I am a Web Developer, and asellus tempus
            porttitor estnecer intiorer. Nulla facilisi. Nulla cursus velit et
            faucibus lobortis. In tincider diam metus tincede mollis aryi
            egestas quis. Nunc vitae felis lectus. Pellentesque imperdiet augue
            erat aliquer interdume turpis congue. Aliquam euismod turpis.
          </p>
          <div className="grid grid-cols-2 mt-10">
            <div>
              <h3 className="font-bold">
                Birthday: <span className="font-semibold ">12 August 1991</span>
              </h3>
              <h3 className="mt-4 font-bold">
                Website:
                <span className="font-semibold "> www.yoursite.com</span>
              </h3>
              <h3 className="mt-4 font-bold">
                Phone: <span className="font-semibold ">01534119604</span>
              </h3>
            </div>
            <div>
              <div>
                <h3 className="font-bold">
                  Degree:
                  <span className="font-semibold ">Honours</span>
                </h3>
                <h3 className="mt-4 font-bold">
                  Mail: <span className="font-semibold ">addo@support.com</span>
                </h3>
                <h3 className="mt-4 font-bold">
                  Linkedin: <span className="font-semibold ">/adminaddo</span>
                </h3>
              </div>
            </div>
          </div>
          <button className="bg-black text-white py-4 px-7 mt-8 rounded-full">
            <Link>Hire Me</Link>
          </button>
          <button className="bg-black text-white py-4 px-7 ml-3 rounded-full">
            <Link>Download CV</Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
