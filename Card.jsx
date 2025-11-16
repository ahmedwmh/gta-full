import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react'
import gsap from 'gsap';
function Card() {
    const videoRef = useRef(null);


    useGSAP(()=>{

        const tl = gsap.timeline({
            scrollTrigger:{
                trigger:".post-card",
                start:"top center",
                end:'bottom center',  
                scrub:true, 
            }
        })

        videoRef.current.onloadedmetadata = ()=>{
            tl.to(videoRef.current , {
                currentTime: videoRef.current.duration,
                 duration:3,
                  ease:"power1.inOut"
                })
        }
    })
  return (
   <section className='post-card'>
        <div className='animated-gradient-bg'></div>
        <div className='post-card-wrapper group hover:rotate-1 transition duration-700'>
                <img src="/images/overlay.webp" alt="" />
                 <video 
                    ref={videoRef}  
                    muted
                    playsInline
                    preload='auto'
                    autoPlay
                    src='/videos/postcard-vd.mp4'
                />
                  <button>
                    Explore Leonida Keys
                  </button>
        </div>

      
   </section>
  )
}

export default Card