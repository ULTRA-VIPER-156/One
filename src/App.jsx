import { useState } from "react";
import Loader from "./Components/Loader";
import ScrubField from "./Components/ScrubField";
import AgentRelay from "./Components/AgentRelay";
import { HexColorPicker } from "react-colorful";
import WakeSlider from './Components/WakeSlider';
import MetaBalls from './Components/MetaBalls';
import Card from "./Components/Card";

import "./App.css";

export default function App() {
  const [fontSize, setFontSize] = useState(50);
  const [key, setKey] = useState(0);
  const [fontWeight, setFontWeight] = useState(600);
  const [fontColor, setFontColor] = useState("#ffffff");
  const [color, setColor] = useState("#a888204f");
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
  //Light mode and dark mode stuff 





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
          
     

      <br />
      

     {false && (
  <div style={{ display: "flex", justifyContent: "center" }}>
  <div
    style={{
      position: "relative",
      overflow: "hidden",
      height: "180px",
      width: "89%",
      backgroundColor: "#202020",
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

    {/*
    }
  <MetaBalls
    color={color}
    cursorBallColor={fontColor}
    variant="solid"
    motion="lava"
    ballCount={10}
    animationSize={11}
    gooeyness={0.2}
    stretch={0.05}
    wobble={0.15}
    enableTransparency
    speed={0.6}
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
    */}
</div>
    
  

</div>
     )}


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

      <div className="settings-container">

        {activeView === "font" && (
          <div>
             <h3 style={{ color: "white" }}>
              Font Settings
            </h3>
          <table>
            <tbody>
              <tr>
              </tr>

              <tr>
                <td>
                  <ScrubField
                    label="Size"
                    suffix="px"
                    value={fontSize}
                    min={16}
                    max={200}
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
            <br />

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
              />
            </div>

            <table style={{ width: "100%" }}>
              <tbody>
                <tr>
                  <td>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px"
                      }}
                    >
                      <label style={colorOptionStyle}>
                        <span>
                          <input
                            type="radio"
                            name="colorTarget"
                            value="background"
                            style={{ ...radioStyle, accentColor: color }}
                            checked={colorTarget === "background"}
                            onChange={e =>
                              setColorTarget(e.target.value)
                            }
                          />
                          Background color
                        </span>

                        <span
                          style={{
                            backgroundColor: color,
                            width: "100%",
                            height: "2px"
                          }}
                        />
                      </label>

                      <label style={colorOptionStyle}>
                        <span>
                          <input
                            type="radio"
                            name="colorTarget"
                            value="font"
                            style={{ ...radioStyle, accentColor: fontColor }}
                            checked={colorTarget === "font"}
                            onChange={e =>
                              setColorTarget(e.target.value)
                            }
                          />
                          Font color
                        </span>

                        <span
                          style={{
                            backgroundColor: fontColor,
                            width: "100%",
                            height: "2px"
                          }}
                        />
                      </label>
                    </div>
                  </td>

                  <td>
                    <HexColorPicker
                      key={colorTarget}
                      color={
                        colorTarget === "background"
                          ? color
                          : fontColor
                      }
                      onChange={
                        colorTarget === "background"
                          ? setColor
                          : setFontColor
                      }
                    />
                  </td>
                </tr>
              </tbody>
            </table>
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
 <div>
  <button onClick={() => setKey(prev => prev + 1)} style={{ marginTop: "20px", padding: "10px 20px", fontSize: "16px", cursor: "pointer" ,width: "100%", maxWidth: "200px", borderRadius: "5px",color: fontColor, backgroundColor: color, border: "none"}}>
        Replay
      </button>

</div>
        </div>
      );
    }
    else{
      content=(
        <div className="desktop-view">
          <p>Desktop view is not supported yet. Please use a mobile device.</p>
        </div>
      );
    }


  return (
    <>
  {content}
      
    </>
  );
}