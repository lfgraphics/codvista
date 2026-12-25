import Container from "@/components/ui/container";
import Image from "next/image";
import Star from "@/components/ui/star";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Gem, Target } from "lucide-react";

export const metadata = {
  title: "Cod Vista | About",
  description: "A full-services digital transformation partner",
  metadataBase: new URL("https://www.codvista.com/about"),
  openGraph: {
    images: ["https://www.codvista.com/logo.png"],
  },
};

const page = () => {
  return (
    <Container>
      <div className="mt-14 md:mt-32 mb-7">
        <h1 className="text-center md:absolute text-white z-40 md:left-[35%] md:text-6xl font-bold text-4xl my-7">
          About Cod Vista
        </h1>
        <div className="flex relative flex-col md:flex-row items-center gap-8">
          <div className="absolute md:-top-4 md:-left-4 -top-4 -left-0 w-7 h-auto">
            <div className="scale-150 z-10">
              <Star color="fill-purple-600"></Star>
            </div>
          </div>
          <div className="image rounded-lg overflow-hidden md:w-[45%] max-h-[75vh] z-0">
            <Image
              className="w-full sm:-translate-y-20 z-400"
              src={"/about/first.jpeg"}
              alt="Cod Vista Team"
              width={300}
              height={450}
            />
          </div>
          <div className="text flex-[55%] justify-center relative">
            <p className="text-xl text-left md:leading-10 md:mb-32">
              Cod Vista is a full-service digital transformation partner founded
              in 2020. Our company serves IT and non IT entities, helping to
              achieve a variety of goals and objectives with digital solutions
              and emerging technologies.
            </p>
            <div className="blanky hidden md:block bg-white w-[50%] absolute bottom-5 left-10 h-[10px]"></div>
          </div>
        </div>
        <div className="mission-vision">
          <h1 className="text-center md:text-6xl font-bold text-4xl my-7 mt-14">
            Our Mission and vision
          </h1>
          <div className="mission-vision-values justify-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-transparent text-gray-200 transition-all ease-in-out hover:scale-105  hover:bg-gray-200 hover:text-black">
              <CardHeader>
                <CardTitle>
                  <Target className="scale-150" />
                  <h3 className="font-semibold text-left text-2xl mt-4 md:text-4xl">
                    Mission
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg md:text-xl ">
                  We build-design alongside our clients to make the world a
                  better place for everyone.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-transparent text-gray-200 transition-all ease-in-out hover:scale-105  hover:bg-gray-200 hover:text-black">
              <CardHeader>
                <CardTitle>
                  <Eye className="scale-150" />
                  <h3 className="font-semibold text-left text-2xl mt-4 md:text-4xl">
                    Vision
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg md:text-xl ">
                  Our company’s vision is fully defined by a simple but
                  comprehensive phrase — We will revolutionize the digital
                  landscape.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-transparent text-gray-200 transition-all ease-in-out hover:scale-105  hover:bg-gray-200 hover:text-black">
              <CardHeader>
                <CardTitle>
                  <Gem className="scale-150" />
                  <h3 className="font-semibold text-left text-2xl mt-4 md:text-4xl">
                    Values
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg md:text-xl ">
                  We do what we love and we do it well.
                  <br />
                  We take pride in our team and continuously evolving nature.
                  <br />
                  We uphold honesty as the bedrock of our agency, fostering
                  transparency and trust in all our interactions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        <div className="why-us?">
          <h1 className="text-center md:text-6xl font-bold text-4xl my-7 mt-14">
            Why Chose Us?
          </h1>
          <div className="mission-vision-values justify-center grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-transparent text-gray-200 transition-all ease-in-out hover:scale-105  hover:bg-gray-200 hover:text-black">
              <CardHeader>
                <CardTitle>
                  <h3 className="font-semibold text-left text-2xl my-7 md:text-4xl">
                    Result-oriented
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg md:text-xl ">
                  For Cod Vista, project success hinges solely on achieving
                  clients' set goals and objectives. With exceptional project
                  management and a talented IT team, we expedite tasks with
                  efficiency and precision, ensuring high-quality and superior
                  outcomes every time.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-transparent text-gray-200 transition-all ease-in-out hover:scale-105  hover:bg-gray-200 hover:text-black">
              <CardHeader>
                <CardTitle>
                  <h3 className="font-semibold text-left text-2xl my-7 md:text-4xl">
                    Flexible
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg md:text-xl ">
                  With a cadre of highly skilled IT professionals alreadyboard,
                  our team swiftly adjusts to meet clients' requirements. We
                  excel in rapid team ramp-up, effortlessly scaling our
                  workforce up or down to match evolving project conditions.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-transparent text-gray-200 transition-all ease-in-out hover:scale-105  hover:bg-gray-200 hover:text-black">
              <CardHeader>
                <CardTitle>
                  <h3 className="font-semibold text-left text-2xl my-7 md:text-4xl">
                    Transparent
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg md:text-xl ">
                  Our cooperation with clients is always open and honest. We
                  ensure regular communication, an established daily reporting
                  system, and tracking tools according to the client’s
                  preferences. Thus, our clients can control all possible
                  aspects of projects.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default page;
