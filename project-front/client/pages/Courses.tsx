import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const ArrowRight = ({ color = "white" }: { color?: string }) => (
  <svg width="17" height="14" viewBox="0 0 17 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M11 1.24023L16 7.24023L11 13.2402" stroke={color} strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M1 7.24023H16" stroke={color} strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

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

interface Course {
  id: number;
  title: string;
  description: string;
  credits: number;
  imageUrl: string;
  createdAt: string;
}

interface CourseCardProps {
  course: Course;
  onEnrollmentSuccess?: () => void;
}

function CourseCard({ course, onEnrollmentSuccess }: CourseCardProps) {
  const navigate = useNavigate();
  const [isEnrolling, setIsEnrolling] = useState(false);
  const student = localStorage.getItem("student");
  const token = localStorage.getItem("token");

  const handleEnroll = async () => {
    if (!token) {
      navigate("/auth/login");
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
        navigate("/auth/login");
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
      onEnrollmentSuccess?.();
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

interface Enrollment {
  enrollmentId: number;
  courseId: number;
  enrollmentDate: string;
  deletable: boolean;
  courseName?: string;
}

function EnrollmentsSidebar({ isOpen, onClose, refreshTrigger }: { isOpen: boolean; onClose: () => void; refreshTrigger: number }) {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState<Map<number, Course>>(new Map());
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchEnrollments = async () => {
      if (!token) return;

      try {
        setLoading(true);
        const response = await fetch("http://localhost:8080/api/enrollments/me", {
          headers: {
            "Authorization": `Bearer ${token}`,
          },
        });

        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("student");
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to fetch enrollments");
        }

        const data = await response.json();
        setEnrollments(data);

        const allCourses = new Map<number, Course>();
        for (const enrollment of data) {
          try {
            const courseResponse = await fetch(`http://localhost:8080/api/courses/${enrollment.courseId}`);
            if (courseResponse.ok) {
              const course = await courseResponse.json();
              allCourses.set(enrollment.courseId, course);
            }
          } catch (err) {
            console.error(`Failed to fetch course ${enrollment.courseId}`);
          }
        }
        setCourses(allCourses);
      } catch (err) {
        console.error("Error fetching enrollments:", err);
      } finally {
        setLoading(false);
      }
    };

    if (isOpen) {
      fetchEnrollments();
    }
  }, [isOpen, token, refreshTrigger]);

  const handleDeleteEnrollment = async (enrollmentId: number) => {
    if (!token) return;

    try {
      const response = await fetch(`http://localhost:8080/api/enrollments/${enrollmentId}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("student");
        return;
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        toast.error(errorData.message || "Failed to delete enrollment");
        return;
      }

      setEnrollments((prev) => prev.filter((e) => e.enrollmentId !== enrollmentId));
      toast.success("Enrollment deleted successfully");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "An error occurred");
    }
  };

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      )}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-edunity-purple/20">
          <h2 className="font-epilogue font-bold text-xl text-edunity-dark">My Courses</h2>
          <button
            onClick={onClose}
            className="text-edunity-muted hover:text-edunity-dark transition-colors text-2xl leading-none"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="h-full overflow-y-auto pb-6">
          {loading ? (
            <div className="p-6 text-center">
              <p className="font-sora text-sm text-edunity-body">Loading courses...</p>
            </div>
          ) : enrollments.length === 0 ? (
            <div className="p-6 text-center">
              <p className="font-sora text-sm text-edunity-body">No enrollments yet</p>
            </div>
          ) : (
            <div className="space-y-3 p-6">
              {enrollments.map((enrollment) => {
                const course = courses.get(enrollment.courseId);
                return (
                  <div
                    key={enrollment.enrollmentId}
                    className={`p-4 border rounded-lg transition-colors ${
                      enrollment.deletable
                        ? "border-edunity-purple/20 hover:border-edunity-purple/40"
                        : "border-gray-200 bg-gray-50"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <h3 className={`font-epilogue font-semibold text-sm mb-1 ${
                          enrollment.deletable
                            ? "text-edunity-dark"
                            : "text-gray-400"
                        }`}>
                          {course?.title || `Course ${enrollment.courseId}`}
                        </h3>
                        <p className={`font-sora text-xs ${
                          enrollment.deletable
                            ? "text-edunity-muted"
                            : "text-gray-400"
                        }`}>
                          {new Date(enrollment.enrollmentDate).toLocaleDateString()}
                        </p>
                      </div>
                      {enrollment.deletable && (
                        <button
                          onClick={() => handleDeleteEnrollment(enrollment.enrollmentId)}
                          className="text-red-500 hover:text-red-700 transition-colors text-lg leading-none"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchKeyword, setSearchKeyword] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [refreshEnrollments, setRefreshEnrollments] = useState(0);
  const student = localStorage.getItem("student");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError(null);
        const url = searchKeyword.trim()
          ? `http://localhost:8080/api/courses/search?keyword=${encodeURIComponent(searchKeyword)}`
          : "http://localhost:8080/api/courses";

        const response = await fetch(url);
        if (!response.ok) {
          throw new Error("Failed to fetch courses");
        }
        const data = await response.json();
        setCourses(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [searchKeyword]);

  const handleEnrollmentSuccess = () => {
    setRefreshEnrollments((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {student && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-edunity-purple text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:bg-edunity-purple-dark transition-colors"
          title="View my courses"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
            <path d="M10 17l-3-3 1.41-1.41L10 14.17l5.59-5.59L17 10"/>
          </svg>
        </button>
      )}
      <main className="pt-[76px]">
        {/* Header Section */}
        <section className="py-8 lg:py-12 bg-white">
          <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
            <div className="text-center mb-6">
              <div className="inline-flex items-center px-5 py-1.5 rounded bg-edunity-purple-light mb-4">
                <span className="font-sora text-sm text-edunity-purple uppercase">All Courses</span>
              </div>
              <h1 className="font-epilogue font-bold text-[42px] lg:text-[60px] leading-[1.2] text-edunity-dark mb-5">
                Explore Our Courses
              </h1>
              <p className="font-sora text-[15px] text-edunity-body leading-[1.9] max-w-2xl mx-auto mb-6">
                Discover a wide range of courses designed to help you achieve your learning goals and advance your career.
              </p>

              {/* Search Bar */}
              <div className="max-w-md mx-auto">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    className="w-full px-6 py-3 rounded-full border-2 border-edunity-purple/20 focus:border-edunity-purple focus:outline-none font-sora text-[15px] text-edunity-dark placeholder-edunity-muted transition-colors"
                  />
                  <svg
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-edunity-muted"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Courses Grid */}
        <section className="py-8 lg:py-12 bg-white">
          <div className="max-w-[1350px] mx-auto px-6 lg:px-8">
            {loading && (
              <div className="flex items-center justify-center py-12">
                <p className="font-sora text-lg text-edunity-body">Loading courses...</p>
              </div>
            )}

            {error && (
              <div className="flex items-center justify-center py-12">
                <p className="font-sora text-lg text-red-600">Error: {error}</p>
              </div>
            )}

            {!loading && !error && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <CourseCard key={course.id} course={course} onEnrollmentSuccess={handleEnrollmentSuccess} />
                ))}
              </div>
            )}

            {!loading && !error && courses.length === 0 && (
              <div className="flex items-center justify-center py-12">
                <p className="font-sora text-lg text-edunity-body">No courses available</p>
              </div>
            )}
          </div>
        </section>
      </main>
      <EnrollmentsSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        refreshTrigger={refreshEnrollments}
      />
      <Footer />
    </div>
  );
}
