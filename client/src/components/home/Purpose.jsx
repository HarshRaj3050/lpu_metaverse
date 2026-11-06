import TechText from "./TechText";
import CircularGallery from "./CircularGallery";

const Purpose = () => {
  return (
    <div className="w-full justify-center items-start ">
      <div>
        <div style={{ width: "100%", height: "180px", position: "relative" }}>
          <TechText
            text="Purpose to built Metavarse"
            className="text-white mt-10"
            fontWeight={600}
            fontSize={150}
            reveal="letter"
            dashLength={4}
            dashGap={2}
            specks={15}
            intro="none"
            introDuration={2}
            clickKick
            guides={false}
            fontFamily=""
            letterSpacing={-0.05}
            accentColor="currentColor"
            reach={200}
            softness={0.7}
            lineStyle="dashed"
            strokeWidth={1.5}
            speed={1}
            bounce={0.4}
            selection
            labels
            color="currentColor"
            align="center"
            draggable
            sweep
          />
        </div>

        <div className="w-full  ">
          <div className="w-full flex px-52 pb-10 ">
            <p className="text-white text-2xl text-justify">
              A metaverse-based virtual hangout platform where students can
              connect, interact, and find like-minded peers within a large
              campus. It creates immersive social spaces, enabling meaningful
              conversations, collaboration, and community building, making it
              easier to discover friendships and networks in a university with
              thousands of students.
            </p>
          </div>
          <div className="w-full relative">
            <div className="absolute top-[-10dvh] w-full">
              <div style={{ height: "550px", position: "relative" }}>
                <CircularGallery
                  bend={3}
                  textColor="#ffffff"
                  borderRadius={0.05}
                  scrollEase={0.05}
                  onItemClick={(item, index) => console.log(item.text, index)}
                  itemSize={1.1}
                  itemAspect={0.78}
                  gap={0.26}
                  wave={1}
                  fadeEdges={0.12}
                  shadow={0.25}
                  scrollSpeed={2}
                  autoScroll={0}
                  snap
                  grayscale={false}
                  showTitles
                  openOnClick
                  intro
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Purpose;
