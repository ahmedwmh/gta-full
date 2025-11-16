import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';


function Final() {
    const videoRef = useRef("null");

    useGSAP(()=>{
        gsap.set(".final-content", {opacity:0})

       const tl = gsap.timeline({
        scrollTrigger:{
            trigger:".final",
            start:"top top",
            end:'90% top',
            pin:true,
            scrub:true,
            markers:true,
        }
        });

        tl.to(".final-content",{opacity:1 ,duration:1,scale:1, ease:'power1.inOut'});

        videoRef.current.onloadedmetadata = ()=>{
            tl.to(videoRef.current , {
                currentTime: videoRef.current.duration,
                 duration:3,
                  ease:"power1.inOut"
                })
        }

    })
  return (
    <section className='final'>
        <div className='final-content size-full'>
            <video
            ref={videoRef}
             src="/videos/output3.mp4"
             playsInline
             preload='auto'
             className='size-full object-cover' 
             >

            </video>
        </div>
    </section>
  )
}

export default Final