import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useState, useEffect } from "react";

// Arrow icon used in pill buttons
const ArrowRight = ({ color = "white" }: { color?: string }) => (
  <svg width="17" height="14" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 1.24023L16 7.24023L11 13.2402" stroke={color} strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1 7.24023H16" stroke={color} strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Pill-shaped button with dark circle on the right
const PillButton = ({
  text,
  bgColor = "bg-edunity-navy",
  circleBg = "bg-[#1F3061]",
  textColor = "text-white",
  arrowColor = "white",
  onClick,
  to,
}: {
  text: string;
  bgColor?: string;
  circleBg?: string;
  textColor?: string;
  arrowColor?: string;
  onClick?: () => void;
  to?: string;
}) => {
  const Component = to ? Link : "button";
  const props = to ? { to } : { onClick };

  return (
    <Component
      {...props}
      className={`flex items-center rounded-full ${bgColor} pl-6 h-[59px] pr-1 gap-0`}
    >
      <span className={`font-sora text-[15px] ${textColor} flex-1 text-left pr-4`}>{text}</span>
      <span className={`w-[58px] h-[58px] rounded-full ${circleBg} flex items-center justify-center flex-shrink-0`}>
        <ArrowRight color={arrowColor} />
      </span>
    </Component>
  );
};

// ===================== NAVBAR =====================
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const student = localStorage.getItem("student");
  const studentData = student ? JSON.parse(student) : null;

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("student");
    window.location.href = "/";
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8 flex items-center justify-between h-[76px]">
        <Link to="/" className="flex items-center gap-2">
          <span className="font-epilogue font-bold text-2xl text-edunity-dark">
            <span className="text-edunity-purple">e</span>dunity
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {["Home", "Course", "Pages", "Blog", "Contact"].map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="font-sora text-[15px] text-edunity-dark hover:text-edunity-purple transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Desktop Auth */}
        <div className="hidden lg:flex items-center gap-4">
          {studentData ? (
            <>
              <span className="font-sora text-[15px] text-edunity-dark">
                {studentData.firstName}
              </span>
              <button
                onClick={handleLogout}
                className="font-sora text-[15px] text-white bg-edunity-purple px-6 py-3 rounded-full hover:bg-edunity-purple-dark transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="font-sora text-[15px] text-edunity-dark hover:text-edunity-purple">
                Login
              </Link>
              <Link
                to="/auth/signup"
                className="font-sora text-[15px] text-white bg-edunity-purple px-6 py-3 rounded-full hover:bg-edunity-purple-dark transition-colors"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button className="lg:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
          <div className="w-6 h-0.5 bg-edunity-dark mb-1.5" />
          <div className="w-6 h-0.5 bg-edunity-dark mb-1.5" />
          <div className="w-6 h-0.5 bg-edunity-dark" />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t px-6 py-4 flex flex-col gap-4">
          {["Home", "Course", "Pages", "Blog", "Contact"].map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="font-sora text-[15px] text-edunity-dark"
              onClick={() => setMobileOpen(false)}
            >
              {item}
            </Link>
          ))}
          {studentData ? (
            <>
              <span className="font-sora text-[15px] text-edunity-dark">
                {studentData.firstName}
              </span>
              <button
                onClick={handleLogout}
                className="font-sora text-[15px] text-white bg-edunity-purple px-6 py-3 rounded-full text-center"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="font-sora text-[15px] text-edunity-dark">Login</Link>
              <Link to="/auth/signup" className="font-sora text-[15px] text-white bg-edunity-purple px-6 py-3 rounded-full text-center">
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

// ===================== HERO =====================
function HeroSection() {
  return (
    <section className="relative pt-[76px] overflow-hidden bg-white">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8 py-16 lg:py-24 flex flex-col lg:flex-row items-center gap-12">
        {/* Left Content */}
        <div className="flex-1 max-w-xl">
          <div className="inline-flex items-center px-5 py-1.5 rounded bg-edunity-purple-light mb-5">
            <span className="font-sora text-sm text-edunity-purple uppercase tracking-wide">Welcome Edunity online courses</span>
          </div>
          <h1 className="font-epilogue font-bold text-[42px] lg:text-[60px] leading-[1.2] text-edunity-dark mb-5 capitalize">
            Achieving Your Dreams Through Education
          </h1>
          <p className="font-sora text-[15px] text-edunity-body leading-[1.9] mb-8 max-w-md">
            We are experienced in educational platform and skilled strategies for the success of our online learning.
          </p>
          <div className="flex items-center gap-4 flex-wrap">
            <PillButton text="Find courses" bgColor="bg-edunity-navy" circleBg="bg-[#1F3061]" to="/courses" />
          </div>

          {/* Instructors */}
          <div className="mt-8 bg-white rounded-xl shadow-[0_0_20px_0_rgba(2,52,117,0.15)] inline-flex flex-col p-8 gap-4">
            <div className="font-sora text-3xl">
              <span className="text-edunity-purple">200+</span>
              <span className="text-edunity-navy"> Instructor</span>
            </div>
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/cfdbce5c4ba57931e3d5c18ae549b597524be3d0?width=340"
              alt="Instructors"
              className="h-12 object-contain"
            />
          </div>
        </div>

        {/* Right Images */}
        <div className="flex-1 relative flex justify-center lg:justify-end">
          <div className="relative">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/8742de5f5963c80fdade52943a9f599c95d4489e?width=1481"
              alt="Students"
              className="w-full max-w-[500px] lg:max-w-[600px] h-[400px] lg:h-[500px] object-cover rounded-lg"
            />
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/cb33dc1328f8f41c2dbed54da8da2066588ceae7?width=1004"
              alt="Student overlay"
              className="absolute bottom-4 left-0 w-[200px] lg:w-[280px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== CATEGORIES =====================
const categories = [
  {
    name: "Business Management",
    bg: "bg-[#EAF6FF]",
    borderColor: "#1B75E8",
    iconBg: "bg-[rgba(27,117,232,0.10)]",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M35.9999 22V20.6666C36.3679 20.6666 36.6666 20.3682 36.6666 20V16C36.6666 15.6317 36.3679 15.3333 35.9999 15.3333H32.3999L32.2708 14.8325C31.976 13.6872 31.5182 12.5901 30.9106 11.5752L30.644 11.1291L33.1999 8.56873C33.4572 8.31092 33.4572 7.89321 33.1999 7.6354L30.3687 4.79999C30.1072 4.55077 29.6966 4.55077 29.4351 4.79999L26.8744 7.36066L26.4286 7.09399C25.4122 6.48618 24.314 6.02837 23.1671 5.73332L22.6666 5.60311V2C22.6666 1.63177 22.3682 1.33333 22 1.33333H18C17.6317 1.33333 17.3333 1.63177 17.3333 2V5.59999L16.8325 5.72941C15.6872 6.02394 14.5901 6.48176 13.5747 7.08853L13.1286 7.35545L10.5687 4.79999C10.307 4.54869 9.89373 4.54869 9.63202 4.79999L6.79999 7.63123C6.67551 7.75545 6.60546 7.9242 6.60546 8.09998C6.60546 8.27602 6.67551 8.44451 6.79999 8.56873L9.36066 11.1291L9.094 11.5752C8.48671 12.5901 8.02863 13.6872 7.7341 14.8325L7.60337 15.3333H4C3.63177 15.3333 3.33333 15.6317 3.33333 16V20C3.33333 20.3682 3.63177 20.6666 4 20.6666V22C2.89557 22 2 21.1044 2 20V16C2 14.8955 2.89557 14 4 14H6.57942C6.85442 13.0781 7.22629 12.188 7.68879 11.3448L5.85546 9.51144C5.48046 9.13722 5.26978 8.62941 5.26978 8.09998C5.26978 7.57056 5.48046 7.06274 5.85546 6.68879L8.68879 3.85546C9.47811 3.09999 10.7226 3.09999 11.512 3.85546L13.3448 5.68801C14.188 5.22577 15.0784 4.85468 16 4.57994V2C16 0.895571 16.8955 0 18 0H22C23.1044 0 24 0.895571 24 2V4.57994C24.9218 4.85468 25.8117 5.22655 26.6552 5.68879L28.4885 3.85546C29.2781 3.09999 30.5223 3.09999 31.3119 3.85546L34.1447 6.68801C34.5195 7.06222 34.7299 7.56951 34.7299 8.0992C34.7299 8.62889 34.5195 9.1367 34.1447 9.51066L32.3114 11.344C32.7736 12.1877 33.1452 13.0781 33.4205 14H35.9999C37.1044 14 37.9999 14.8955 37.9999 16V20C37.9999 21.1044 37.1044 22 35.9999 22Z" fill="#1B75E8"/>
        <path d="M20 23.334C17.7909 23.334 16 21.5428 16 19.334C16 17.1249 17.7909 15.334 20 15.334C22.2094 15.334 24 17.1249 24 19.334C23.9976 21.5423 22.2083 23.3316 20 23.334Z" fill="#1B75E8"/>
      </svg>
    ),
  },
  {
    name: "Arts & Design",
    bg: "bg-[#FEF2F4]",
    borderColor: "#FF6881",
    iconBg: "bg-[rgba(255,104,129,0.15)]",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M25.7828 10.4662C25.992 10.467 26.1895 10.3695 26.3161 10.2028C27.1484 9.07634 27.4701 7.6524 27.2028 6.27753C27.1459 6.04245 26.9662 5.8566 26.7331 5.79189C26.5001 5.72719 26.2503 5.79378 26.0804 5.9659C25.9105 6.13802 25.8471 6.38867 25.9148 6.62086C26.0744 7.59781 25.8362 8.598 25.2535 9.39818C25.1019 9.60019 25.0776 9.87046 25.1905 10.0963C25.3034 10.3222 25.5343 10.4648 25.7868 10.4648L25.7828 10.4662Z" fill="#FF6881"/>
        <path d="M20 5C15 5 10 10 10 18C10 26 15 31 20 31C25 31 30 26 30 18C30 10 25 5 20 5Z" fill="#FF6881" fillOpacity="0.2"/>
        <circle cx="20" cy="18" r="4" fill="#FF6881"/>
      </svg>
    ),
  },
  {
    name: "Personal Development",
    bg: "bg-[#EEFBF5]",
    borderColor: "#00BC65",
    iconBg: "bg-[#D1F5E4]",
    icon: (
      <svg width="46" height="40" viewBox="0 0 46 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17.888 29.0993C17.7168 29.0993 17.5442 29.0404 17.4035 28.9205L12.56 24.7963C12.3929 24.6539 12.2969 24.4459 12.2969 24.2262C12.2969 24.0069 12.3934 23.7989 12.56 23.6565L17.4035 19.5322C17.718 19.2641 18.1904 19.3021 18.4586 19.6166C18.7263 19.9315 18.6887 20.4039 18.3738 20.6717L14.1998 24.2262L18.3738 27.7807C18.6887 28.0488 18.7263 28.5212 18.4586 28.8357C18.3103 29.0099 18.0998 29.0993 17.888 29.0993Z" fill="#00BC65"/>
        <path d="M27.4491 29.0993C27.2373 29.0993 27.0268 29.0099 26.8789 28.8357C26.6108 28.5212 26.6488 28.0488 26.9633 27.7807L31.1372 24.2262L26.9633 20.6717C26.6488 20.4039 26.6108 19.9315 26.8789 19.6166C27.1467 19.3021 27.6195 19.2641 27.9336 19.5322L32.777 23.6565C32.9441 23.7989 33.0402 24.0069 33.0402 24.2262C33.0402 24.4459 32.9441 24.6539 32.777 24.7963L27.9336 28.9205C27.7928 29.0404 27.6203 29.0993 27.4491 29.0993Z" fill="#00BC65"/>
        <path d="M20.9538 32.1926C20.9024 32.1926 20.8506 32.1872 20.7984 32.1763C20.3941 32.0911 20.1351 31.6939 20.2203 31.2896L23.2389 16.9576C23.3241 16.5533 23.7209 16.2943 24.1257 16.3795C24.53 16.4647 24.789 16.8615 24.7038 17.2662L21.6851 31.5983C21.6108 31.9508 21.3 32.1926 20.9538 32.1926Z" fill="#00BC65"/>
        <path d="M40.3116 40H5.02558C2.25466 40 0 37.7458 0 34.9744V5.02558C0 2.25466 2.25466 0 5.02558 0H40.3116C43.0825 0 45.3372 2.25466 45.3372 5.02558V34.9744C45.3372 37.7458 43.0825 40 40.3116 40ZM5.02558 1.49698C3.08001 1.49698 1.49698 3.08001 1.49698 5.02558V34.9744C1.49698 36.92 3.08001 38.503 5.02558 38.503H40.3116C42.2572 38.503 43.8402 36.92 43.8402 34.9744V5.02558C43.8402 3.08001 42.2572 1.49698 40.3116 1.49698H5.02558Z" fill="#00BC65"/>
        <path d="M44.5887 11.9853H0.748491C0.334983 11.9853 0 11.6503 0 11.2368C0 10.8237 0.334983 10.4883 0.748491 10.4883H44.5887C45.0022 10.4883 45.3372 10.8237 45.3372 11.2368C45.3372 11.6503 45.0022 11.9853 44.5887 11.9853Z" fill="#00BC65"/>
      </svg>
    ),
  },
  {
    name: "UI/UX Design",
    bg: "bg-[#FFFAEF]",
    borderColor: "#F2A700",
    iconBg: "bg-[#FFF3D9]",
    icon: (
      <svg width="38" height="40" viewBox="0 0 38 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 0C8.5 0 0 8.5 0 19C0 29.5 8.5 38 19 38C29.5 38 38 29.5 38 19C38 8.5 29.5 0 19 0ZM19 6C22.3 6 25 8.7 25 12C25 15.3 22.3 18 19 18C15.7 18 13 15.3 13 12C13 8.7 15.7 6 19 6ZM19 34C14 34 9.6 31.4 7 27.4C7.1 22.3 17.1 19.5 19 19.5C20.9 19.5 30.9 22.3 31 27.4C28.4 31.4 24 34 19 34Z" fill="#F2A700"/>
      </svg>
    ),
  },
  {
    name: "Graphic Design",
    bg: "bg-[#F7F3FF]",
    borderColor: "#4500D0",
    iconBg: "bg-[#DFD4F4]",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M39.6505 29.1037L35.5517 27.0543L32.9432 20.2688C32.9124 20.1886 32.8655 20.1156 32.8053 20.0543L16.4075 13.4427C16.2943 13.3977 16.1705 13.3867 16.0511 13.4111C15.9318 13.4355 15.8222 13.4943 15.7358 13.5802L13.5771 15.7389C13.4923 15.8254 13.4345 15.9346 13.4107 16.0533L19.9127 32.5932C19.9448 32.6729 19.993 32.7451 20.0543 32.8053L27.0543 35.5517L29.1037 39.6505C29.1468 39.7409 29.2111 39.8196 29.291 39.8799C29.3709 39.9403 29.4642 39.9805 29.5629 39.9973L39.813 30.1034C39.8844 30.0344 39.9384 29.9494 39.9705 29.8554C40.0025 29.7614 40.0117 29.6612 39.9973 29.5629Z" fill="#4500D0" fillOpacity="0.2"/>
        <circle cx="26" cy="24" r="3" fill="#4500D0"/>
        <path d="M14.75 16.33L15.1 15.98L23.16 24.04C22.62 24.79 22.4 25.72 22.51 26.63C22.63 27.54 23.09 28.38 23.79 28.97C24.5 29.57 25.4 29.87 26.32 29.83C27.24 29.79 28.11 29.41 28.76 28.76C29.41 28.11 29.79 27.24 29.83 26.32C29.87 25.4 29.57 24.5 28.97 23.79C28.38 23.09 27.54 22.63 26.63 22.51C25.72 22.4 24.79 22.62 24.04 23.16L15.98 15.1L16.33 14.75L31.87 20.97L34.33 27.35L27.35 34.33L20.97 31.87L14.75 16.33Z" fill="#4500D0"/>
      </svg>
    ),
  },
  {
    name: "Digital Marketing",
    bg: "bg-[#FFF0F8]",
    borderColor: "#BB0064",
    iconBg: "bg-[#FFDAF0]",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 2L24 10L33 11.3L26.5 17.6L28.1 26.6L20 22.4L11.9 26.6L13.5 17.6L7 11.3L16 10L20 2Z" fill="#BB0064" fillOpacity="0.2" stroke="#BB0064" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M38.84 4.51L34.49 6.93C34.11 7.14 33.97 7.62 34.18 7.99C34.39 8.37 34.87 8.51 35.25 8.3L39.6 5.88C39.98 5.67 40.11 5.19 39.9 4.81C39.69 4.44 39.22 4.3 38.84 4.51Z" fill="#BB0064"/>
        <path d="M38.38 12.6L35.36 11.79C34.95 11.68 34.52 11.93 34.41 12.35C34.3 12.76 34.54 13.19 34.96 13.3L37.98 14.11C38.4 14.22 38.82 13.97 38.93 13.56C39.05 13.14 38.8 12.71 38.38 12.6Z" fill="#BB0064"/>
        <path d="M30.8 1.67L29.99 4.69C29.88 5.11 30.12 5.54 30.54 5.65C30.96 5.76 31.38 5.51 31.5 5.1L32.31 2.08C32.42 1.66 32.17 1.23 31.75 1.12C31.34 1.01 30.91 1.26 30.8 1.67Z" fill="#BB0064"/>
      </svg>
    ),
  },
  {
    name: "Exclusive man",
    bg: "bg-[#F3F4FE]",
    borderColor: "#0011BB",
    iconBg: "bg-[#DCDFFD]",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="15" r="8" fill="#0011BB" fillOpacity="0.15" stroke="#0011BB" strokeWidth="1.5"/>
        <path d="M5 38C5 29 12 24 20 24C28 24 35 29 35 38" stroke="#0011BB" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="20" cy="15" r="4" fill="#0011BB"/>
      </svg>
    ),
  },
  {
    name: "Product Design",
    bg: "bg-[#FFF7EF]",
    borderColor: "#D16900",
    iconBg: "bg-[#FFECD9]",
    icon: (
      <svg width="42" height="41" viewBox="0 0 42 41" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M39.57 31.38H2.07C1 31.38 0.13 30.52 0.13 29.45V2.77C0.13 1.71 1 0.83 2.07 0.83H39.57C40.64 0.83 41.51 1.7 41.51 2.77V29.45C41.51 30.52 40.64 31.38 39.57 31.38ZM2.07 1.77C1.52 1.77 1.07 2.22 1.07 2.77V29.45C1.07 30 1.52 30.44 2.07 30.44H39.57C40.12 30.44 40.57 29.99 40.57 29.45V2.77C40.57 2.22 40.11 1.77 39.57 1.77H2.07Z" fill="#D16900"/>
        <path d="M30.25 40.83H11.39C11.12 40.83 10.92 40.62 10.92 40.36V39C10.92 38 11.73 37.18 12.74 37.18H28.9C29.91 37.18 30.72 38 30.72 39V40.36C30.72 40.61 30.52 40.83 30.25 40.83Z" fill="#D16900"/>
        <rect x="8" y="8" width="26" height="18" rx="2" fill="#D16900" fillOpacity="0.15"/>
      </svg>
    ),
  },
  {
    name: "Video & Photography",
    bg: "bg-[#F1FBFF]",
    borderColor: "#00A9ED",
    iconBg: "bg-[#DCF5FF]",
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M34.83 1.25H5.18C4.13 1.25 3.14 1.66 2.4 2.4C1.66 3.14 1.25 4.13 1.25 5.18V24.83C1.25 25.87 1.66 26.86 2.4 27.6C3.14 28.34 4.13 28.75 5.18 28.75H34.83C35.87 28.75 36.86 28.34 37.6 27.6C38.34 26.86 38.75 25.87 38.75 24.83V5.18C38.75 4.13 38.34 3.14 37.6 2.4C36.86 1.66 35.87 1.25 34.83 1.25ZM36.25 24.83C36.25 25.2 36.1 25.57 35.83 25.83C35.57 26.1 35.2 26.25 34.83 26.25H5.18C4.8 26.25 4.43 26.1 4.17 25.83C3.9 25.57 3.75 25.2 3.75 24.83V5.18C3.75 4.8 3.9 4.43 4.17 4.17C4.43 3.9 4.8 3.75 5.18 3.75H34.83C35.2 3.75 35.57 3.9 35.83 4.17C36.1 4.43 36.25 4.8 36.25 5.18V24.83Z" fill="#00A9ED"/>
        <path d="M26.91 13.94L16.91 7.69C16.72 7.57 16.51 7.51 16.28 7.5C16.06 7.49 15.84 7.55 15.64 7.66C15.45 7.76 15.29 7.92 15.17 8.12C15.06 8.31 15 8.53 15 8.75V21.25C15 21.47 15.06 21.69 15.17 21.88C15.29 22.08 15.45 22.24 15.64 22.34C15.84 22.45 16.06 22.51 16.28 22.5C16.51 22.49 16.72 22.43 16.91 22.31L26.91 16.06C27.09 15.95 27.24 15.79 27.35 15.61C27.45 15.42 27.5 15.21 27.5 15C27.5 14.78 27.45 14.58 27.35 14.39C27.24 14.2 27.09 14.05 26.91 13.94ZM17.5 19V11L23.89 15L17.5 19Z" fill="#00A9ED"/>
        <path d="M36.04 33.13H31.25C30.99 32.22 30.44 31.43 29.69 30.87C28.93 30.3 28.02 30 27.08 30C26.14 30 25.23 30.3 24.47 30.87C23.72 31.43 23.17 32.22 22.91 33.13H2.5C2.17 33.13 1.85 33.26 1.62 33.49C1.38 33.73 1.25 34.04 1.25 34.38C1.25 34.71 1.38 35.02 1.62 35.26C1.85 35.49 2.17 35.63 2.5 35.63H22.91C23.18 36.53 23.73 37.32 24.48 37.88C25.23 38.44 26.14 38.75 27.08 38.75C28.02 38.75 28.93 38.44 29.68 37.88C30.44 37.32 30.99 36.53 31.25 35.63H36.04C36.37 35.63 36.69 35.49 36.92 35.26C37.16 35.02 37.29 34.71 37.29 34.38C37.29 34.04 37.16 33.73 36.92 33.49C36.69 33.26 36.37 33.13 36.04 33.13Z" fill="#00A9ED"/>
      </svg>
    ),
  },
];

function CategoriesSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-5 py-1.5 rounded bg-edunity-purple-light mb-4">
            <span className="font-sora text-sm text-edunity-purple uppercase tracking-wide">Categories</span>
          </div>
          <h2 className="font-epilogue font-bold text-[36px] lg:text-[45px] text-edunity-dark">
            Browse By Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className={`flex items-center gap-5 p-5 rounded-xl ${cat.bg} hover:shadow-md transition-shadow cursor-pointer`}
            >
              <div
                className={`w-20 h-20 rounded-full ${cat.iconBg} flex items-center justify-center flex-shrink-0`}
                style={{ border: `1px dashed ${cat.borderColor}` }}
              >
                {cat.icon}
              </div>
              <h3 className="font-epilogue font-bold text-xl text-edunity-dark">{cat.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== COURSES =====================
const courses = [
  {
    id: 1,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/ecc1e50acd5ce354b199a917b1dd4fb64b9c6868?width=764",
    category: "Digital Marketing",
    rating: "4.5k",
    price: "$50.00",
    title: "It Statistics Data Science And Business Analysis",
    lessons: 10,
    duration: "19h 30m",
    students: "20+",
    instructor: "Samantha",
    avatar: "https://api.builder.io/api/v1/image/assets/TEMP/8a0ae3547ed8621fc4e7c3118a4ec50228fdffb7?width=88",
  },
  {
    id: 2,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/8ce94d0985028de500d667b08d36d32b74cd2f9e?width=764",
    category: "Digital Marketing",
    rating: "4.5k",
    price: "$50.00",
    title: "Bilginer Adobe Illustrator For Graphic Design",
    lessons: 10,
    duration: "19h 30m",
    students: "20+",
    instructor: "Charles",
    avatar: "https://api.builder.io/api/v1/image/assets/TEMP/aee2f751121138c8f0e776c2f47c52842b80d3a8?width=88",
  },
  {
    id: 3,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/6f129e1d869a4c0b203808c61e9441e8b2e13b11?width=764",
    category: "Digital Marketing",
    rating: "4.5k",
    price: "$50.00",
    title: "Starting SEO as your Home Based Business",
    lessons: 10,
    duration: "19h 30m",
    students: "20+",
    instructor: "Morgan",
    avatar: "https://api.builder.io/api/v1/image/assets/TEMP/7db7905e8fb52eda6230eca4656970436ad4deac?width=88",
  },
  {
    id: 4,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/6f129e1d869a4c0b203808c61e9441e8b2e13b11?width=764",
    category: "Digital Marketing",
    rating: "4.5k",
    price: "$50.00",
    title: "Bilginer Adobe Illustrator For Graphic Design",
    lessons: 10,
    duration: "19h 30m",
    students: "20+",
    instructor: "Brian Brewer",
    avatar: "https://api.builder.io/api/v1/image/assets/TEMP/4c75945f4b6f5f7f35bee317839b742e1dedada2?width=88",
  },
  {
    id: 5,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/766b986b97d27f164e4a790e9c633f93e7084bf2?width=764",
    category: "Digital Marketing",
    rating: "4.5k",
    price: "$50.00",
    title: "It Statistics Data Science And Business Analysis",
    lessons: 10,
    duration: "19h 30m",
    students: "20+",
    instructor: "Rodriquez",
    avatar: "https://api.builder.io/api/v1/image/assets/TEMP/6f1681c0558763c890f449f7211a746058a82439?width=88",
  },
  {
    id: 6,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/04e4f85071792042f004fbcd2ce27f068d902515?width=764",
    category: "Digital Marketing",
    rating: "4.5k",
    price: "$50.00",
    title: "Starting SEO as your Home Based Business",
    lessons: 10,
    duration: "19h 30m",
    students: "20+",
    instructor: "Morgan",
    avatar: "https://api.builder.io/api/v1/image/assets/TEMP/052bb052670180cd0463ef83593f96729597455e?width=88",
  },
];

function CourseCard({ course }: { course: typeof courses[0] }) {
  return (
    <div className="rounded-lg border border-dashed border-edunity-purple bg-[#F4F5F8] overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative">
        <img src={course.image} alt={course.title} className="w-full h-52 object-cover rounded-t-lg" />
        <div className="absolute bottom-4 left-4 bg-edunity-navy text-white text-xs font-sora px-4 py-2 rounded">
          {course.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Rating + Price */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-3 h-3 text-orange-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-epilogue text-sm text-edunity-muted">{course.rating}</span>
          </div>
          <span className="font-epilogue text-sm font-medium text-edunity-purple">{course.price}</span>
        </div>

        {/* Title */}
        <h3 className="font-epilogue font-semibold text-xl text-edunity-dark leading-snug mb-4 flex-1">
          {course.title}
        </h3>

        {/* Meta */}
        <div className="bg-white rounded flex items-center gap-4 px-4 py-2 mb-4 text-sm font-sora text-edunity-navy flex-wrap">
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 16 16"><rect x="1" y="1" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M5 8h6M5 11h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            Lesson {course.lessons}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/><path d="M8 4v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 16 16"><path d="M8 9a4 4 0 100-8 4 4 0 000 8zM2 15c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            Students {course.students}
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={course.avatar} alt={course.instructor} className="w-10 h-10 rounded-full border-2 border-edunity-purple object-cover" />
            <span className="font-epilogue text-sm font-medium text-edunity-navy">{course.instructor}</span>
          </div>
          <button className="flex items-center gap-2 bg-edunity-purple text-white rounded-full px-5 py-2 text-sm font-sora hover:bg-edunity-purple-dark transition-colors">
            Enroll
            <svg width="16" height="8" viewBox="0 0 21 8" fill="none">
              <path d="M20.35 4.35C20.55 4.16 20.55 3.84 20.35 3.65L17.17 0.46C16.98 0.27 16.66 0.27 16.46 0.46C16.27 0.66 16.27 0.98 16.46 1.17L19.29 4L16.46 6.83C16.27 7.02 16.27 7.34 16.46 7.54C16.66 7.73 16.98 7.73 17.17 7.54L20.35 4.35ZM0 4.5H20V3.5H0V4.5Z" fill="white"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

interface ApiCourse {
  id: number;
  title: string;
  description: string;
  credits: number;
  imageUrl: string;
  createdAt: string;
}

function ApiCourseCard({ course }: { course: ApiCourse }) {
  const student = localStorage.getItem("student");
  const token = localStorage.getItem("token");
  const [isEnrolling, setIsEnrolling] = useState(false);

  const handleEnroll = async () => {
    if (!token) {
      window.location.href = "/auth/login";
      return;
    }

    try {
      setIsEnrolling(true);

      const response = await fetch("http://localhost:8080/api/enrollments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ courseId: course.id }),
      });

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("student");
        window.location.href = "/auth/login";
        toast.error("Session expired. Please login again.");
        return;
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.message || errorData.error || "Failed to enroll in course";
        toast.error(errorMessage);
        return;
      }

      toast.success(`Successfully enrolled in ${course.title}!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsEnrolling(false);
    }
  };

  return (
    <div className="rounded-lg border border-dashed border-edunity-purple bg-[#F4F5F8] overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative">
        <img src={course.imageUrl} alt={course.title} className="w-full h-52 object-cover rounded-t-lg" />
        <div className="absolute bottom-4 left-4 bg-edunity-navy text-white text-xs font-sora px-4 py-2 rounded">
          Course
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Credits */}
        <div className="flex items-center justify-between mb-3">
          <span className="font-epilogue text-sm font-medium text-edunity-purple">{course.credits} Credits</span>
        </div>

        {/* Title */}
        <h3 className="font-epilogue font-semibold text-xl text-edunity-dark leading-snug mb-4 flex-1">
          {course.title}
        </h3>

        {/* Description */}
        <p className="font-sora text-[14px] text-edunity-body leading-relaxed mb-4 flex-1">
          {course.description}
        </p>

        {/* Footer */}
        {student ? (
          <button
            onClick={handleEnroll}
            disabled={isEnrolling}
            className="flex items-center gap-2 bg-edunity-purple text-white rounded-full px-5 py-2 text-sm font-sora hover:bg-edunity-purple-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors w-full justify-center"
          >
            {isEnrolling ? "Enrolling..." : "Enroll"}
            <svg width="16" height="8" viewBox="0 0 21 8" fill="none">
              <path d="M20.35 4.35C20.55 4.16 20.55 3.84 20.35 3.65L17.17 0.46C16.98 0.27 16.66 0.27 16.46 0.46C16.27 0.66 16.27 0.98 16.46 1.17L19.29 4L16.46 6.83C16.27 7.02 16.27 7.34 16.46 7.54C16.66 7.73 16.98 7.73 17.17 7.54L20.35 4.35ZM0 4.5H20V3.5H0V4.5Z" fill="white"/>
            </svg>
          </button>
        ) : (
          <Link
            to="/auth/login"
            className="flex items-center gap-2 bg-edunity-purple text-white rounded-full px-5 py-2 text-sm font-sora hover:bg-edunity-purple-dark transition-colors w-full justify-center"
          >
            Enroll
            <svg width="16" height="8" viewBox="0 0 21 8" fill="none">
              <path d="M20.35 4.35C20.55 4.16 20.55 3.84 20.35 3.65L17.17 0.46C16.98 0.27 16.66 0.27 16.46 0.46C16.27 0.66 16.27 0.98 16.46 1.17L19.29 4L16.46 6.83C16.27 7.02 16.27 7.34 16.46 7.54C16.66 7.73 16.98 7.73 17.17 7.54L20.35 4.35ZM0 4.5H20V3.5H0V4.5Z" fill="white"/>
            </svg>
          </Link>
        )}
      </div>
    </div>
  );
}

function CoursesSection() {
  const [apiCourses, setApiCourses] = useState<ApiCourse[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:8080/api/courses");
        if (!response.ok) {
          throw new Error("Failed to fetch courses");
        }
        const data = await response.json();
        setApiCourses(data.slice(0, 6));
      } catch (err) {
        toast.error("Failed to load courses");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <section
      className="py-16 lg:py-24 bg-cover bg-center"
      style={{ backgroundImage: "url('https://api.builder.io/api/v1/image/assets/TEMP/c7240d281ad194ae0c1281e46900c02184440052?width=3806')" }}
    >
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center px-5 py-1.5 rounded bg-edunity-purple-light mb-4">
              <span className="font-sora text-sm text-edunity-purple uppercase">Top Popular Course</span>
            </div>
            <h2 className="font-epilogue font-bold text-[36px] lg:text-[45px] text-edunity-dark leading-tight">
              Edunity Course{" "}
              <span className="relative inline-block">
                <span>student</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 168 20" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
                  <path d="M4 16C30 8 80 4 164 10" stroke="#704FE6" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>{" "}
              can <br className="hidden lg:block" />join with us.
            </h2>
          </div>
          <PillButton text="Show more" bgColor="bg-edunity-purple" circleBg="bg-edunity-purple-dark" to="/courses" />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <p className="font-sora text-lg text-white">Loading courses...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {apiCourses.map((course) => (
              <ApiCourseCard key={course.id} course={course} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ===================== ABOUT =====================
function AboutSection() {
  return (
    <section className="py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Images */}
          <div className="flex-1 relative">
            <div className="relative grid grid-cols-2 gap-4">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/bfe1a0a089c62ea5c985c9164638873541a67234?width=582"
                alt="About 1"
                className="rounded-xl object-cover w-full h-56 lg:h-72"
              />
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/4c05f6c3f95e10f123b5971e26a0e68d6a2e0d2c?width=412"
                alt="About 2"
                className="rounded-xl object-cover w-full h-48 lg:h-56 self-start mt-8"
              />
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/26196aaaa81aec3d2f3d83cbdcd2cb406d194459?width=1106"
                alt="About 3"
                className="rounded-xl object-cover col-span-2 w-full h-48 lg:h-64"
              />
            </div>
            {/* Experience badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-edunity-yellow rounded-full w-40 h-40 flex flex-col items-center justify-center border-4 border-white shadow-lg">
              <span className="font-sora font-bold text-4xl text-edunity-body">8+</span>
              <span className="font-sora text-lg text-edunity-body">Years Of</span>
              <span className="font-sora text-lg text-edunity-body">Experience</span>
            </div>
          </div>

          {/* Right Content */}
          <div className="flex-1">
            <div className="inline-flex items-center px-5 py-1.5 rounded bg-edunity-purple-light mb-4">
              <span className="font-sora text-sm text-edunity-purple uppercase">Our about us</span>
            </div>
            <h2 className="font-epilogue font-bold text-[36px] lg:text-[45px] text-edunity-dark leading-tight mb-5">
              Learn & Grow your{" "}
              <span className="relative inline-block">
                <span>skills</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 120 20" fill="none" preserveAspectRatio="none">
                  <path d="M3 15C30 5 80 2 117 10" stroke="#704FE6" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
              <br />From anywhere
            </h2>
            <p className="font-sora text-[17px] text-edunity-body leading-[1.9] mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris..
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {[
                { title: "Flexible Classes", desc: "Suspendisse ultrice gravida dictum fusce placerat ultricies integer quis auctor elit sed vulputate mi sit." },
                { title: "Expert Instructors", desc: "Suspendisse ultrice gravida dictum fusce placerat ultricies integer quis auctor elit sed vulputate mi sit." },
              ].map((item) => (
                <div key={item.title}>
                  <h4 className="font-epilogue font-bold text-[17px] uppercase text-edunity-dark mb-2">{item.title}</h4>
                  <p className="font-sora text-[17px] text-edunity-dark leading-loose">{item.desc}</p>
                </div>
              ))}
            </div>

            <PillButton text="Load More" bgColor="bg-edunity-purple" circleBg="bg-edunity-purple-dark" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== CTA BANNER =====================
function CTABanner() {
  return (
    <section
      className="relative py-16 overflow-hidden"
      style={{
        backgroundImage: "url('https://api.builder.io/api/v1/image/assets/TEMP/68f000b5aba9dcc0728cbb263008ff8f57e6a14d?width=3806')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-edunity-navy/85" />
      <div className="relative max-w-[1350px] mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div>
          <p className="font-sora text-white/80 text-lg mb-1">Join Our New Session</p>
          <h2 className="font-epilogue font-bold text-3xl lg:text-4xl text-white">
            Call To Enroll Your Child
          </h2>
          <h3 className="font-epilogue font-bold text-2xl lg:text-3xl text-edunity-yellow mt-1">
            (+91)958423452
          </h3>
        </div>

        <div className="flex items-center gap-6">
          <div
            className="w-20 h-20 rounded-full bg-white flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
            style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.47)" }}
          >
            <svg className="w-6 h-6 text-edunity-purple fill-current ml-1" viewBox="0 0 20 20">
              <path d="M6 4l10 6-10 6V4z" />
            </svg>
          </div>
          <a href="#" className="font-sora text-white text-xl underline hover:text-edunity-yellow transition-colors">
            watch now
          </a>
        </div>
      </div>
    </section>
  );
}

// ===================== STATS =====================
const stats = [
  { value: "3K+", label: "Successfully Trained" },
  { value: "15K+", label: "Classes Completed" },
  { value: "97K+", label: "Satisfaction Rate" },
  { value: "102K+", label: "Students Community" },
];

function StatsSection() {
  return (
    <section className="py-8 lg:py-12">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
        <div
          className="rounded-[100px] py-8 px-8 lg:px-16"
          style={{
            background: `url('https://api.builder.io/api/v1/image/assets/TEMP/b3fd9a2222704c75eb5cea88e3292a6d18dc402a?width=2640') center / cover no-repeat, #FFD25D`,
          }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.value} className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-8 h-8 text-edunity-dark" fill="none" viewBox="0 0 38 38" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="19" cy="12" r="7"/>
                    <path d="M5 36c0-7.7 6.3-12 14-12s14 4.3 14 12" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="font-epilogue font-bold text-3xl text-edunity-dark">{stat.value}</div>
                  <div className="font-sora text-[15px] text-edunity-dark capitalize">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== WHY CHOOSE US =====================
const features = [
  { title: "World Class Trainers", desc: "Gravida dictum fusce placerat ultricies integer" },
  { title: "Easy Learning", desc: "Gravida dictum fusce placerat ultricies integer" },
  { title: "Flexible", desc: "Gravida dictum fusce placerat ultricies integer" },
  { title: "Affordable Price", desc: "Gravida dictum fusce placerat ultricies integer" },
];

function WhyChooseUsSection() {
  return (
    <section className="py-16 lg:py-24 overflow-hidden">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left */}
          <div className="flex-1">
            <div className="inline-flex items-center px-5 py-1.5 rounded bg-edunity-purple-light mb-4">
              <span className="font-sora text-sm text-edunity-purple uppercase">Why Choose Us</span>
            </div>
            <h2 className="font-epilogue font-bold text-[36px] lg:text-[45px] text-edunity-dark leading-tight mb-5">
              Creating A Community Of Life Long{" "}
              <span className="relative inline-block">
                <span>Learners.</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 168 20" fill="none" preserveAspectRatio="none">
                  <path d="M4 16C30 8 80 4 164 10" stroke="#704FE6" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </h2>
            <p className="font-sora text-[17px] text-edunity-body leading-[1.9] mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris..
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((f) => (
                <div key={f.title} className="bg-edunity-purple-light rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-2">
                    <svg className="w-5 h-5 text-edunity-purple flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <h4 className="font-epilogue font-semibold text-[17px] text-edunity-dark capitalize">{f.title}</h4>
                  </div>
                  <p className="font-sora text-[15px] text-edunity-muted leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 relative">
            <div className="relative border-[10px] border-white shadow-2xl rounded-lg overflow-hidden">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/ee2909172624914917003c2e3e1c9996642d0764?width=1060"
                alt="Community"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/3a06f0e8a3c3fa67f0d5f119ffe72d7d1ef5e105?width=710"
              alt="Floating"
              className="absolute -top-8 -right-4 w-36 lg:w-48 hidden lg:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== TESTIMONIALS =====================
const testimonials = [
  { name: "Kathy Sullivan", role: "CEO at ordian it", text: '"Lorem ipsum dolor sit amet, elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Orci nulla pellentesque dignissim enim. Amet consectetur adipiscing"' },
  { name: "Elsie Stroud", role: "CEO at Edwards", text: '"Lorem ipsum dolor sit amet, elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Orci nulla pellentesque dignissim enim. Amet consectetur adipiscing"' },
  { name: "Kathy Sullivan", role: "CEO at ordian it", text: '"Lorem ipsum dolor sit amet, elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Orci nulla pellentesque dignissim enim. Amet consectetur adipiscing"' },
];

function TestimonialsSection() {
  return (
    <section
      className="py-16 lg:py-24 overflow-hidden"
      style={{
        backgroundImage: "url('https://api.builder.io/api/v1/image/assets/TEMP/f2b2bb388d4f6cf4209f16d9ca9bb1fe07ca5c25?width=3806')",
        backgroundSize: "104px 104px",
        backgroundRepeat: "repeat",
      }}
    >
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-5 py-1.5 rounded bg-edunity-purple-light mb-4">
          <span className="font-sora text-sm text-edunity-purple uppercase">Testimonial</span>
        </div>
        <h2 className="font-epilogue font-bold text-[36px] lg:text-[45px] text-edunity-dark leading-tight mb-14">
          Creating A Community Of<br />Life Long Learners.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-8 border border-edunity-navy relative text-left hover:shadow-lg transition-shadow">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/690fc9606c3b5928b6e6a3208611c70f821e5396?width=140"
                alt="quote"
                className="w-16 h-10 absolute -top-5 left-6"
              />
              <p className="font-sora text-[17px] text-edunity-body leading-[1.9] mb-6">{t.text}</p>
              <h5 className="font-epilogue font-bold text-xl text-edunity-dark">{t.name}</h5>
              <p className="font-sora text-[17px] text-edunity-purple">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== INSTRUCTORS =====================
const instructors = [
  {
    name: "Esther Howard",
    role: "Junior Instructor",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/e476e135f85a578432ad886a15e816d7c911b961?width=747",
  },
  {
    name: "Beverly Hathcock",
    role: "Junior Instructor",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/7916bbdb1075bca8b2c85d377e978879b932a087?width=747",
  },
  {
    name: "Donald Gonzales",
    role: "Junior Instructor",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/401f67a2fec10d5c508908141c9e21216f63ef86?width=747",
  },
  {
    name: "Eddie Lenz",
    role: "Junior Instructor",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/b038d59551a77b3a7ba26eeb1a8e28b67e79ff36?width=747",
  },
];

function InstructorsSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start gap-12">
          {/* Left Content */}
          <div className="flex-none lg:w-80">
            <div className="inline-flex items-center px-5 py-1.5 rounded bg-edunity-purple-light mb-4">
              <span className="font-sora text-sm text-edunity-purple uppercase">Our Instructor</span>
            </div>
            <h2 className="font-epilogue font-bold text-[36px] lg:text-[45px] text-edunity-dark leading-tight mb-5">
              Meet Our Expert Instructor
            </h2>
            <p className="font-sora text-[17px] text-edunity-body leading-[1.9] mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris..
            </p>
            <div className="flex flex-col gap-3">
              <PillButton text="Contact us" bgColor="bg-edunity-purple" circleBg="bg-edunity-purple-dark" />
              <PillButton text="Find courses" bgColor="bg-edunity-navy" circleBg="bg-[#1F3061]" />
            </div>
          </div>

          {/* Right Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {instructors.map((inst) => (
              <div key={inst.name} className="rounded-lg border-[6px] border-edunity-purple overflow-hidden relative">
                <img src={inst.image} alt={inst.name} className="w-full h-72 lg:h-80 object-cover" />
                {/* Social button */}
                <div className="absolute top-8 right-8 w-11 h-11 bg-edunity-purple rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"/>
                  </svg>
                </div>
                {/* Name card */}
                <div className="absolute bottom-4 left-4 right-4 bg-white rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-epilogue font-bold text-lg text-edunity-dark capitalize">{inst.name}</h4>
                    <p className="font-sora text-sm text-edunity-purple capitalize">{inst.role}</p>
                  </div>
                  <div className="w-8 h-8 bg-edunity-purple-light rounded-full flex items-center justify-center">
                    <svg width="14" height="8" viewBox="0 0 21 8" fill="none">
                      <path d="M20.35 4.35C20.55 4.16 20.55 3.84 20.35 3.65L17.17 0.46C16.98 0.27 16.66 0.27 16.46 0.46C16.27 0.66 16.27 0.98 16.46 1.17L19.29 4L16.46 6.83C16.27 7.02 16.27 7.34 16.46 7.54C16.66 7.73 16.98 7.73 17.17 7.54L20.35 4.35ZM0 4.5H20V3.5H0V4.5Z" fill="#704FE6"/>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== DISCOVER =====================
function DiscoverSection() {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-[#F2F2F2] to-transparent">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-5 py-1.5 rounded bg-edunity-purple-light mb-4">
            <span className="font-sora text-sm text-edunity-purple uppercase">Choose your career</span>
          </div>
          <h2 className="font-epilogue font-bold text-[36px] lg:text-[45px] text-edunity-dark">
            Discover your gain
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Purple Card */}
          <div className="bg-edunity-purple rounded-lg overflow-hidden relative h-72 lg:h-80">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/d3a2fdeefdd14dea5e7412cd3cc30a8de61e1218?width=1284"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/7dfe9a917b947ee1052bb039bb58c6dd08834da5?width=748"
              alt="Training"
              className="absolute right-0 bottom-0 h-full object-contain"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-center">
              <p className="font-sora text-xl text-white mb-2">Start from today</p>
              <h3 className="font-epilogue font-bold text-xl text-white mb-6">
                Join our training courses &<br />Build your skill.
              </h3>
              <div>
                <button className="flex items-center rounded-full bg-edunity-yellow pl-6 h-[59px] pr-1 gap-0">
                  <span className="font-sora text-[15px] text-edunity-dark pr-4">Join now</span>
                  <span className="w-[58px] h-[58px] rounded-full bg-[#FEB65C] flex items-center justify-center flex-shrink-0">
                    <ArrowRight color="#0E2A46" />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Yellow Card */}
          <div className="bg-edunity-yellow rounded-lg overflow-hidden relative h-72 lg:h-80">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/d3a2fdeefdd14dea5e7412cd3cc30a8de61e1218?width=1284"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/237243f59045df98f1a4082b931a080a887ba7ed?width=502"
              alt="Training"
              className="absolute right-0 bottom-0 h-full object-contain"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-center">
              <p className="font-sora text-xl text-white mb-2">Start from today</p>
              <h3 className="font-epilogue font-bold text-xl text-white mb-6">
                Join our training courses &<br />Build your skill.
              </h3>
              <div>
                <PillButton text="Join now" bgColor="bg-edunity-purple" circleBg="bg-edunity-purple-dark" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== BLOG =====================
const blogPosts = [
  {
    id: 1,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/142100f459a6b9e361d41dc3d5924141dbc2a63a?width=728",
    date: "14 June 2023",
    comments: "Comment (06)",
    title: "velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat",
  },
  {
    id: 2,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/ef6f37c59ce31ae56b4a4c9bb2d9aa6587664245?width=728",
    date: "21 April 2024",
    comments: "Comment (06)",
    title: "velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat",
  },
  {
    id: 3,
    image: "https://api.builder.io/api/v1/image/assets/TEMP/e147b5b75dd43d79519d966fe42fb92e1f52ace9?width=728",
    date: "14 June 2023",
    comments: "Comment (06)",
    title: "velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat",
  },
];

function BlogSection() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center px-5 py-1.5 rounded bg-edunity-purple-light mb-4">
              <span className="font-sora text-sm text-edunity-purple uppercase">Blog Post</span>
            </div>
            <h2 className="font-epilogue font-bold text-[36px] lg:text-[45px] text-edunity-dark">Most Popular Post.</h2>
          </div>
          <PillButton text="all blog post" bgColor="bg-edunity-purple" circleBg="bg-edunity-purple-dark" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <div
              key={post.id}
              className="rounded-lg p-6 flex flex-col"
              style={{
                background: `url('https://api.builder.io/api/v1/image/assets/TEMP/db9b43d3cfe34374750791484d8854261a8b195e?width=848') center / cover no-repeat`,
              }}
            >
              <img src={post.image} alt={post.title} className="w-full h-48 object-cover rounded-xl mb-4" />
              <div className="flex items-center gap-4 mb-4 text-sm font-sora text-edunity-muted">
                <span className="flex items-center gap-1">
                  <svg className="w-3 h-3 text-edunity-purple" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"/></svg>
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3 h-3 text-edunity-purple" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"/></svg>
                  {post.comments}
                </span>
              </div>
              <h3 className="font-epilogue font-semibold text-[19px] text-edunity-dark leading-snug mb-6 flex-1">
                {post.title}
              </h3>
              <button className="flex items-center rounded-full bg-edunity-purple-light pl-6 h-12 pr-1 gap-0 self-start">
                <span className="font-sora text-[15px] text-edunity-purple pr-4">read more</span>
                <span className="w-10 h-10 rounded-full bg-[#E3DBFF] flex items-center justify-center flex-shrink-0">
                  <ArrowRight color="#704FE6" />
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===================== NEWSLETTER =====================
function NewsletterSection() {
  const [email, setEmail] = useState("");

  return (
    <section className="bg-edunity-purple py-16 relative overflow-hidden">
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/94da1fff132c07274188c680c28fb4d38b8218d1?width=604"
        alt=""
        className="absolute left-0 top-0 w-56 lg:w-72 opacity-60 pointer-events-none"
      />
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/072a2607a27ccb9f9d550a50edaca1cc356aa9b8?width=784"
        alt=""
        className="absolute right-0 bottom-0 w-48 lg:w-72 opacity-60 pointer-events-none"
      />

      <div className="relative max-w-[1350px] mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        <div className="flex-1">
          <h2 className="font-epilogue font-bold text-3xl lg:text-[45px] text-white mb-3">Join Our Newsletter</h2>
          <p className="font-sora text-[18px] text-white/90">
            Subscribe our newsletter to get our latest update &amp; news.
          </p>
        </div>

        <div className="flex-1 w-full">
          <div className="flex bg-white rounded-xl overflow-hidden h-20">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email:"
              className="flex-1 px-6 font-sora text-[16px] text-edunity-muted outline-none"
            />
            <button className="bg-black text-white font-sora font-semibold text-[17px] px-8 whitespace-nowrap hover:bg-edunity-dark transition-colors">
              Subscribe now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===================== FOOTER =====================
function Footer() {
  return (
    <footer
      className="pt-16 pb-8 text-white"
      style={{
        background: `url('https://api.builder.io/api/v1/image/assets/TEMP/78bae4da685a3e1b6db39ee6e08503369e4b93cf?width=3806') center / cover no-repeat, #0E2A46`,
      }}
    >
      <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="font-epilogue font-bold text-2xl mb-4">
              <span className="text-edunity-purple">e</span>dunity
            </div>
            <p className="font-sora text-sm text-white/70 leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex gap-3">
              {["facebook", "twitter", "instagram", "linkedin"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-edunity-purple transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-6H9v-2h2V8c0-2.21 1.34-3 3-3 .88 0 1.76.07 2 .11V7h-1.5c-.83 0-1 .39-1 .97V10h2.5l-.5 2h-2v6h-2.5z"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="font-epilogue font-bold text-lg mb-5">Our Services</h4>
            <ul className="space-y-3">
              {["Online Courses", "Career Development", "Expert Training", "Certification", "Live Classes", "Student Support"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-sora text-sm text-white/70 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-epilogue font-bold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {["About Us", "Courses", "Blog", "Contact", "Privacy Policy", "Terms & Conditions"].map((item) => (
                <li key={item}>
                  <a href="#" className="font-sora text-sm text-white/70 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Gallery */}
          <div>
            <h4 className="font-epilogue font-bold text-lg mb-5">Gallery</h4>
            <div className="grid grid-cols-3 gap-2">
              {[
                "https://api.builder.io/api/v1/image/assets/TEMP/142100f459a6b9e361d41dc3d5924141dbc2a63a?width=728",
                "https://api.builder.io/api/v1/image/assets/TEMP/ef6f37c59ce31ae56b4a4c9bb2d9aa6587664245?width=728",
                "https://api.builder.io/api/v1/image/assets/TEMP/e147b5b75dd43d79519d966fe42fb92e1f52ace9?width=728",
                "https://api.builder.io/api/v1/image/assets/TEMP/ecc1e50acd5ce354b199a917b1dd4fb64b9c6868?width=764",
                "https://api.builder.io/api/v1/image/assets/TEMP/8ce94d0985028de500d667b08d36d32b74cd2f9e?width=764",
                "https://api.builder.io/api/v1/image/assets/TEMP/766b986b97d27f164e4a790e9c633f93e7084bf2?width=764",
              ].map((src, i) => (
                <img key={i} src={src} alt="" className="w-full h-16 object-cover rounded" />
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center">
          <p className="font-sora text-sm text-white/60">
            Copyright © 2024 Edunity. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ===================== MAIN PAGE =====================
export default function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <CoursesSection />
        <CTABanner />
        <StatsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
