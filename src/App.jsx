import { useState } from "react";
import Loader from "./Components/Loader";
import ScrubField from "./Components/ScrubField";
import AgentRelay from "./Components/AgentRelay";
import { HexColorPicker } from "react-colorful";
import WakeSlider from './Components/WakeSlider';
import MetaBalls from './Components/MetaBalls';
import Card from "./Components/Card";
import GlassSurface, {  GlassGroup, GlassLens } from './Components/GlassSurface';
import GlideSelect from './Components/GlideSelect';


import "./App.css";
import { set } from "animejs";

export default function App() {
  const [fontSize, setFontSize] = useState(50);
  const [key, setKey] = useState(0);
  const [fontWeight, setFontWeight] = useState(600);
  const [fontColor, setFontColor] = useState("#ffffff");
  const [color, setColor] = useState("#eb0c00");
  const [activeView, setActiveView] = useState("font");
  const [colorTarget, setColorTarget] = useState("background");
  //ets for duration 
  const [duration, setDuration] = useState(2400);
  //sets for delay
  const [delay, setDelay] = useState(1200);
  //hold delays sets 
  const [holdDelay, setHoldDelay] = useState(1200);
  //function to handle end of animamtion delay
  const [endDelay, setEndDelay] = useState(1000);
  //states for fonts i guess
  const [fontFamily, setFontFamily] = useState("Inter");
  const [fontStyle, setFontStyle] = useState("normal");

//const for glide select 

const formats = [
  { value: 'Inter', label: 'Inter', tag: 'Default' },
  { value: 'Sans', label: 'Sans', tag: 'Minimal' },
  { value: 'Outfit', label: 'Outfit', tag: 'Rounded' },
  { value: 'Nunito', label: 'Nunito', tag: 'Warm' },
  { value: 'Urbanist', label: 'Urbanist', tag: 'styled' }
];
//options for the the type 
const TextOptions = [
  { value: 'normal', label: 'Normal', tag: 'Default' },
  { value: 'Italic', label: 'Italic', tag: 'Slanted' },
  { value: 'Oblique', label: 'Oblique', tag: 'Slanted' },
  { value: 'Bold', label: 'Bold', tag: 'Strong' }

];
//const on off toggles for the switch 
  const [enabled, setEnabled] = useState(false);



  function handleContainerChange(id) {
    setActiveView(id);
  }

  const colorOptionStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    backgroundColor: "#1e1e1e",
    borderRadius: "8px",
    padding: "10px",
    cursor: "pointer"
  };
  let content;

  const radioStyle = {
    appearance: "auto",
    position: "static",
    opacity: 1,
    width: "auto",
    pointerEvents: "auto",
    marginRight: "8px",
    cursor: "pointer"
  };
  if (window.innerWidth <= 600) 
    {
      content=(
        <div className="mobile-view">
     <div>     
    <div
    style={{
      marginLeft:"20px",
      marginTop:"20px",
      display:"flex",
      gap:2
    }}
    >
       <GlassSurface
    width={60}
    height={45}
    borderRadius={25}
    tint="auto"
    tintOpacity={1}
    frost={7}
    refraction={2}
    depth={10}
    zoom={1}
    dispersion={0.2}
    shine={1}
    disabled={true}
    lightAngle={0}
    saturation={1}
    brightness={1}
    elasticity={1}
    followPointer={false}
  >
    <svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 1024 1024"
  width="1.7em"
  height="11.0em"
  fill="currentColor"
  style={{ verticalAlign: "middle", overflow: "hidden" }}
  className="icon"
>
  <path
    d="M307.2 675.84a61.44 61.44 0 0 1 0 122.88h-40.96a61.44 61.44 0 1 1 0-122.88H307.2z m450.56 0a61.44 61.44 0 1 1 0 122.88H532.48a61.44 61.44 0 0 1 0-122.88h225.28zM307.2 450.56a61.44 61.44 0 0 1 0 122.88h-40.96a61.44 61.44 0 1 1 0-122.88H307.2z m450.56 0a61.44 61.44 0 1 1 0 122.88H532.48a61.44 61.44 0 0 1 0-122.88h225.28zM307.2 225.28a61.44 61.44 0 0 1 0 122.88h-40.96a61.44 61.44 0 1 1 0-122.88H307.2z m450.56 0a61.44 61.44 0 0 1 0 122.88H532.48a61.44 61.44 0 0 1 0-122.88h225.28z"
  />
</svg>
   
    
  </GlassSurface>
  <GlassSurface
    width={140}
    height={45}
    borderRadius={25}
    tint="auto"
    tintOpacity={1}
    frost={7}
    refraction={2}
    depth={10}
    zoom={1}
    dispersion={0.2}
    shine={1}
    disabled={true}
    lightAngle={0}
    saturation={1}
    brightness={1}
    elasticity={1}
    followPointer={false}
  >
    Swipe Loader
    
  </GlassSurface>

{/*dark mode light mode toggle here i guess  */}

{/*I kind hate having to guess the exports for this glass thing especially one i got online  */}


    <div
    style={{
      
    }}
    
    >
      <div className="iconD">
        
      </div>
      
      <GlassSurface
        width={50}
        height={31}
        borderRadius={24}
        style={{ display: 'flex', alignItems: 'center' }}
      >
        <GlassLens
          control="switch"
          value={enabled ? 1 : 0}
          onChange={value => setEnabled(value === 1)}
          width={21}
          height={21}
          inset={4}
        />
      </GlassSurface>

    </div>


    </div>
    </div>
      <br />
      

  <div style={{ display: "flex", justifyContent: "center" }}>
    

  <div
    style={{
      position: "relative",
      overflow: "hidden",
      height: "180px",
      width: "89%",
      backgroundColor: "#0000007a",
      borderRadius: "19px",
      marginBottom: "20px",
      isolation: "isolate",
      
    }}
  >
    
    <Loader
      key={key}
      preview={true}
      color={color}
      fontFamily="Arial"
      fontSize={fontSize}
      fontWeight={fontWeight}
      fontColor={fontColor}
      easing="bezier"
      bezier={[0.83, 0, 0.17, 1]}
      duration={duration}
      startDelay={delay}
      holdDelay={holdDelay}
      exitDuration={endDelay}
    />

    
  <MetaBalls
    color={color}
    cursorBallColor={fontColor}
    variant="solid"
    motion="lava"
    ballCount={5}
    animationSize={8}
    gooeyness={0.2}
    stretch={0.05}
    wobble={0.25}
    enableTransparency
    speed={0.8}
    clumpFactor={0.65}
    cursorBallSize={3}
    hoverSmoothness={0.03}
    stickiness={0.8}
    lineWidth={1.5}
    rings={4}
    enableMouseInteraction
    clickBurst
    intro
/>
<div
  style={{
    position: "absolute",
    bottom: "10px",
    right: "10px",
    zIndex: 1,
    display:"flex",
    gap:6
  }}
>
   <GlassSurface
    width={50}
    height={35}
    borderRadius={25}
    tint="auto"
    tintOpacity={0.7}
    frost={2}
    refraction={7}
    depth={20}
    zoom={1}
    dispersion={0.2}
    shine={2}
    lightAngle={0}
    shadow={0.5}
    saturation={1}
    brightness={1}
    elasticity={1}
    followPointer={false}
  >
    <span>
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  width={18}
  height={20}
  fill="none"
>
  <path
    d="M22 14C22 17.7712 22 19.6569 20.8284 20.8284C19.6569 22 17.7712 22 14 22"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    opacity={0.5}
  />
  <path
    d="M10 22C6.22876 22 4.34315 22 3.17157 20.8284C2 19.6569 2 17.7712 2 14"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
  />
  <path
    d="M10 2C6.22876 2 4.34315 2 3.17157 3.17157C2 4.34315 2 6.22876 2 10"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    opacity={0.5}
  />
  <path
    d="M14 2C17.7712 2 19.6569 2 20.8284 3.17157C22 4.34315 22 6.22876 22 10"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
  />
</svg>
      
    </span>
  </GlassSurface>
  <GlassSurface
     width={50}
    height={35}
    borderRadius={25}
    tint="auto"
    tintOpacity={0.7}
    frost={2}
    refraction={7}
    depth={20}
    zoom={1}
    dispersion={0.2}
    shine={2}
    lightAngle={0}
    shadow={0.5}
    saturation={1}
    brightness={1}
    elasticity={1}
    followPointer={false}
    onClick={() => setKey(prev => prev + 1)}
  >
    <span>
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  width={18}
  height={20}
  fill="none"
>
  <path
    d="M3 12L3 18.9671C3 21.2763 5.53435 22.736 7.59662 21.6145L10.7996 19.8727M3 8L3 5.0329C3 2.72368 5.53435 1.26402 7.59661 2.38548L20.4086 9.35258C22.5305 10.5065 22.5305 13.4935 20.4086 14.6474L14.0026 18.131"
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
  />
</svg>
      
    </span>
  </GlassSurface>
</div>

</div>
    
  

</div>


      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center"
        }}
      >
        <AgentRelay
          agents={[
            {
              id: "font",
              name: "Font Settings",
              task: "Style",
              color: fontColor
            },
            {
              id: "color",
              name: "Colors",
              task: "Design",
              color: color
            },
            {
              id: "animation",
              name: "Animation",
              task: "Mechanics",
              color: "#2bca26"
            }
          ]}
          value={activeView}
          onChange={handleContainerChange}
          width="88%"
          spacing={12}
          duration={1000}
          showTasks
          colored
          disabled={false}
        />
      </div>
      <div>
        
      </div>
      

      <div className="settings-container">

        {activeView === "font" && (
          <div>
             <h3 style={{ color: "white" }}>
              Font Settings
            </h3>
            {/* Here i would like to have some kind of display or demo for the text*/}
            {/*A tabe kinda form sounds cool but nah  */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
              <div style={{ width: "100%",height: "35px", maxWidth: "400px", textAlign: "center" }}>
                <p style={{ color: fontColor, fontSize: `${fontSize}px`, fontWeight: fontWeight, marginBottom: "10px" , fontFamily: fontFamily, fontStyle: fontStyle }}>
                  100%
                  </p>
                  </div>
            </div>
          <table>
            <tbody>
              <tr>
                <td>
          <GlideSelect
            options={formats}
            defaultValue="png"
            onChange={(value) => setFontFamily(value)}
            ariaLabel="Export format"
            showTags
            accentColor="#e1e1e1"
            surfaceColor="#27272a"
            highlightColor="#5b5b61"
            textColor="#ffffff"
            size="lg"
            radius={12}
            menuWidth={176}
            placeholder="Inter"
            placement="bottom"
            align="left"
            popDuration={180}
            glideDuration={220}
            rememberPosition
            disabled={false}
          />

                </td>
                <td>
                  <GlideSelect
                      options={TextOptions}
                      defaultValue="png"
                      onChange={(value) => setFontStyle(value)}
                      ariaLabel="Export format"
                      showTags
                      accentColor="#e1e1e1"
                      surfaceColor="#27272a"
                      highlightColor="#5b5b61"
                      textColor="#ffffff"
                      size="lg"
                      radius={12}
                      menuWidth={176}
                      placeholder="Normal"
                      placement="bottom"
                      align="left"
                      popDuration={180}
                      glideDuration={220}
                      rememberPosition
                      disabled={false}
                    />
                </td>
              </tr>

              <tr>
                <td>
                  <ScrubField
                    label="Size"
                    suffix="px"
                    value={fontSize}
                    min={20}
                    max={103}
                    step={1}
                    size="lg"
                    onChange={setFontSize}
                  />
                </td>

                <td>
                  <ScrubField
                    label="Weight"
                    suffix=""
                    value={fontWeight}
                    min={100}
                    max={900}
                    step={10}
                    size="lg"
                    onChange={setFontWeight}
                  />
                </td>
              </tr>
            </tbody>
          </table>
          </div>
        )}

        {activeView === "color" && (
          <div>

            <h3 style={{ color: "white" }}>
              Color Settings
            </h3>

           <div style={{
              display: "flex",
              justifyContent: "center"
            }}>
              <Card 
               BackgroundColor={color}
               FontColor={fontColor}
               //This will dyanmically change as the color changes in the back 
               onBackgroundColorChange={setColor}
               onFontColorChange={setFontColor}
              />
            </div>

          </div>
        )}

        {activeView === "animation" && (
         <div>
          <br />

   <h3 style={{ color: "white" }}>
Animation Settings
            </h3>



  <table style={{ width: "100%", tableLayout: "fixed" }}>
    <tbody>
      <tr>
        <td style={{ width: "25%" }}>
          <p>Duration</p>
        </td>

        <td style={{ width: "75%" }}>
          <div
            style={{
              width: "100%",
              maxWidth: 320,
              minWidth: 0,
              boxSizing: "border-box"
            }}
          >
            <WakeSlider
              defaultValue={duration}
              min={0}
              max={20000}
              step={100}
              bars={32}
              height={26}
              restHeight={11}
              gap={4}
              fillColor="#f5f5f5"
              trackColor="#27272a"
              sensitivity={1}
              reach={6}
              skew={0.6}
              glide={0.3}
              smoothing={100}
              showValue
              onChange={value => setDuration(value)}
              disabled={false}
            />
          </div>
        </td>
      </tr>
      <tr>
        <td style={{ width: "25%" }}>
          <p>start Delay</p>
        </td>

        <td style={{ width: "75%" }}>
          <div
            style={{
              width: "100%",
              maxWidth: 320,
              minWidth: 0,
              boxSizing: "border-box"
            }}
          >
            <WakeSlider
              defaultValue={delay}
              min={0}
              max={9000}
              step={100}
              bars={32}
              height={26}
              restHeight={11}
              gap={4}
              fillColor="#f5f5f5"
              trackColor="#27272a"
              sensitivity={1}
              reach={6}
              skew={0.6}
              glide={0.3}
              smoothing={100}
              showValue
              onChange={value => setDelay(value)}
              disabled={false}
            />
          </div>
        </td>
      </tr>
       <tr>
        <td style={{ width: "25%" }}>
          <p>Hold Delay</p>
        </td>

        <td style={{ width: "75%" }}>
          <div
            style={{
              width: "100%",
              maxWidth: 320,
              minWidth: 0,
              boxSizing: "border-box"
            }}
          >
            <WakeSlider
              defaultValue={holdDelay}
              min={0}
              max={5000}
              step={100}
              bars={32}
              height={26}
              restHeight={11}
              gap={4}
              fillColor="#f5f5f5"
              trackColor="#27272a"
              sensitivity={1}
              reach={6}
              skew={0.6}
              glide={0.3}
              smoothing={100}
              showValue
              onChange={value => setHoldDelay(value)}
              disabled={false}
            />
          </div>
        </td>
      </tr>
      <tr>
        <td style={{ width: "25%" }}>
          <p>End Delay</p>
        </td>

        <td style={{ width: "75%" }}>
          <div
            style={{
              width: "100%",
              maxWidth: 320,
              minWidth: 0,
              boxSizing: "border-box"
            }}
          >
            <WakeSlider
              defaultValue={endDelay}
              min={0}
              max={5000}
              step={100}
              bars={32}
              height={26}
              restHeight={11}
              gap={4}
              fillColor="#f5f5f5"
              trackColor="#27272a"
              sensitivity={1}
              reach={6}
              skew={0.6}
              glide={0.3}
              smoothing={100}
              showValue
              onChange={value => setEndDelay(value)}
              disabled={false}
            />
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</div>
        )}

      </div>
 
        </div>
      );
    }
    else{
      content=(
        <div className="desktop-view">
          <div class="bento-container">
              <div class="bento-box-box-3b898aa4-4540-4773-8857-30464ac0e23b">
                <p>
                  
                </p>
              </div>
              <div class="bento-box-box-34ef3923-e717-4170-84c9-5949302bb411">Box 2</div>
          </div>
        </div>
      );
    }


  return (
    <>
  {content}
      
    </>
  );
}