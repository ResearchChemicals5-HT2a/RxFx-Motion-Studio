import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const C = {
  bg: '#07121F', panel: '#11283D', text: '#F5FAFF', muted: '#B3C7D7',
  blue: '#218BC1', green: '#17A779', amber: '#D79A2B', red: '#D44855',
};
const quadrants = [
  {title:'Performative accountability', description:'Apologies without sustained change', color:C.blue, start:300},
  {title:'Genuine accountability', description:'Acknowledgment, repair and change', color:C.green, start:180},
  {title:'Denial and avoidance', description:'Dismissal or refusal of responsibility', color:C.amber, start:420},
  {title:'Active manipulation', description:'Blame reversal, gaslighting or retaliation', color:C.red, start:540},
];
const fade = (frame:number, start:number, duration=24) =>
  interpolate(frame,[start,start+duration],[0,1],{
    extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)
  });

export const AccountabilityMatrix:React.FC = () => {
  const frame = useCurrentFrame();
  const {width,height} = useVideoConfig();
  const vertical = height > width;
  const introOut = 1-fade(frame,76,14);
  // Keep the complete matrix visible through 27 seconds, then crossfade.
  const gridOpacity = fade(frame,90,34)*(1-fade(frame,810,20));
  const closingOpacity = fade(frame,810,20);
  const intro = frame < 90;
  return (
    <AbsoluteFill style={{backgroundColor:C.bg,fontFamily:'Arial, Helvetica, sans-serif',color:C.text,overflow:'hidden'}}>
      <AbsoluteFill style={{opacity:.36,background:'radial-gradient(circle at 50% 45%, #24516E, #07121F 65%)'}}/>
      <div style={{position:'absolute',left:vertical?68:135,right:vertical?68:135,
        top:vertical?190:76,textAlign:'center',opacity:intro?fade(frame,0)*introOut:fade(frame,92)}}>
        <div style={{fontSize:vertical?24:22,fontWeight:750,color:'#79C8F0',letterSpacing:4,marginBottom:20}}>RXFX / HUMAN DYNAMICS</div>
        <div style={{fontSize:vertical?51:54,lineHeight:1.13,fontWeight:800,letterSpacing:'-0.025em'}}>
          {intro?'When someone causes harm, what happens next?':'Four patterns of response to harm'}
        </div>
        <div style={{fontSize:vertical?26:23,color:C.muted,marginTop:20}}>Family dynamics and friendship dynamics</div>
      </div>
      <div style={{opacity:gridOpacity,position:'absolute',left:vertical?84:320,right:vertical?84:320,
        top:vertical?590:300,height:vertical?830:605}}>
        <div style={{position:'absolute',top:-65,left:0,right:0,textAlign:'center',fontSize:vertical?24:22,fontWeight:700,color:C.muted}}>Acknowledgment of harm ↑</div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gridTemplateRows:'1fr 1fr',gap:vertical?15:18,height:'100%'}}>
          {quadrants.map(q=>{
            const activated=fade(frame,q.start,25);
            // Each teaching section lasts four seconds (120 frames at 30 fps).
            const highlighted=frame>=q.start&&frame<q.start+120;
            return (
              <div key={q.title} style={{background:C.panel,border:`3px solid ${highlighted?q.color:'#36516A'}`,
                boxShadow:highlighted?`0 0 35px ${q.color}66`:'none',borderRadius:22,
                padding:vertical?'39px 24px':'36px 34px',opacity:Math.max(.23,activated),
                transform:`scale(${highlighted?1.02:1})`,display:'flex',flexDirection:'column',justifyContent:'center'}}>
                <div style={{width:70,height:7,background:q.color,borderRadius:8,marginBottom:25}}/>
                <div style={{fontSize:vertical?29:33,fontWeight:760,lineHeight:1.18,marginBottom:17}}>{q.title}</div>
                <div style={{fontSize:vertical?23:23,lineHeight:1.34,color:C.muted}}>{q.description}</div>
              </div>
            );
          })}
        </div>
        <div style={{position:'absolute',left:0,right:0,bottom:vertical?-77:-51,textAlign:'center',fontSize:vertical?22:21,color:C.muted}}>
          Passive response ← Behavioral response → Active response
        </div>
      </div>
      <div style={{opacity:closingOpacity,position:'absolute',left:vertical?85:270,right:vertical?85:270,top:vertical?725:355,textAlign:'center'}}>
        <div style={{fontSize:vertical?56:67,fontWeight:800,lineHeight:1.17,letterSpacing:'-0.025em'}}>
          Accountability is not measured by what someone says.
        </div>
        <div style={{marginTop:43,fontSize:vertical?48:58,fontWeight:850,color:'#61E3B3'}}>
          It is measured by what they change.
        </div>
      </div>
      <div style={{position:'absolute',left:vertical?65:135,right:vertical?65:135,bottom:vertical?65:27,fontSize:vertical?17:16,textAlign:'center',color:'#91ADBF'}}>
        Educational conceptual framework • Not a clinical assessment
      </div>
    </AbsoluteFill>
  );
};
