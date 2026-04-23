import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ContactCard = () => {
  const [isHovered, setIsHovered] = useState(false);

  // ضع إيميلك هنا
  const myEmail = "abdulmalik.sami11@gmail.com"; 

  const handleEmailClick = (e) => {
    // نمنع انتشار الحدث عشان ما يصير تداخل مع الحركات الثانية
    e.stopPropagation();
    // نفتح برنامج الإيميل
    window.location.href = `mailto:${myEmail}`;
  };

  return (
    <div className="flex justify-center items-center py-20 w-full" style={{ perspective: '2000px' }}>
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        // أضفنا الضغط هنا كدعم إضافي
        onClick={isHovered ? handleEmailClick : undefined}
        animate={{ rotateY: isHovered ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        style={{
          width: '550px',
          height: '380px',
          position: 'relative',
          transformStyle: 'preserve-3d',
          cursor: isHovered ? 'pointer' : 'default'
        }}
      >
        {/* FRONT FACE: Glassmorphism */}
        <div style={{
          position: 'absolute', 
          inset: 0, 
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden',
          borderRadius: '12px', 
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(30px)', 
          border: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          zIndex: 2,
          opacity: isHovered ? 0 : 1,
          transition: 'opacity 0.3s',
          pointerEvents: isHovered ? 'none' : 'auto' // يسمح بمرور الضغطة للظهر لما تنقلب
        }}>
          <h2 style={{
            fontSize: '2.5rem', fontWeight: '900', textTransform: 'uppercase',
            background: 'linear-gradient(to right, #fff 20%, #888 50%, #fff 80%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundSize: '200% auto', animation: 'shine 4s linear infinite'
          }}>Get in Touch</h2>
        </div>

        {/* BACK FACE: Image */}
        <div 
          onClick={handleEmailClick}
          style={{
            position: 'absolute', 
            inset: 0, 
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)', 
            borderRadius: '12px', 
            overflow: 'hidden',
            zIndex: 1
          }}
        >
          <img 
            src="/BETTER CALL ABDULMALIK.jpg" 
            alt="Contact Me" 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
        </div>
      </motion.div>
      <style>{`@keyframes shine { to { background-position: 200% center; } }`}</style>
    </div>
  );
};

export default ContactCard;