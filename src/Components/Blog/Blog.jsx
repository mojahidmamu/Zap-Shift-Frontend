
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
  FaArrowRight,
  FaCalendarAlt,
  FaClock,
  FaChevronLeft,
  FaChevronRight,
  FaTimes,
  FaTruck,
  FaBoxOpen,
  FaShieldAlt,
  FaMapMarkerAlt,
  FaCreditCard,
  FaStore,
  FaShippingFast,
  FaCheckCircle,
} from "react-icons/fa";

const blogs = [
  {
    id: 1,
    category: "Delivery Trends",
    title: "How Same-Day Delivery is Transforming E-Commerce in Bangladesh",
    author: "Zap Shift Team",
    date: "June 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1000&q=85",
    excerpt:
      "Discover how faster delivery services are changing customer expectations and helping online businesses grow.",
    content: [
      "The e-commerce industry in Bangladesh is growing rapidly. As more customers shop online, their expectations are changing too. Customers no longer want to wait several days without knowing when their orders will arrive.",
      "Same-day delivery is becoming an important part of the modern shopping experience. It allows customers to receive their orders faster and helps businesses build stronger relationships with their customers.",
      "For online businesses, faster delivery can improve customer satisfaction, encourage repeat purchases, and create a competitive advantage. However, it requires proper order management, efficient delivery operations, and clear communication.",
      "Zap Shift aims to make the delivery experience more convenient through an organized platform that connects customers, businesses, and delivery operations.",
    ],
    takeaways: [
      "Faster delivery improves customer satisfaction.",
      "Real-time communication builds customer confidence.",
      "Efficient order management supports business growth.",
    ],
  },
  {
    id: 2,
    category: "Packaging Tips",
    title: "5 Essential Tips for Safe Parcel Packaging",
    author: "Operations Team",
    date: "June 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&q=85",
    excerpt:
      "Learn how to protect your products during transportation with simple and effective packaging techniques.",
    content: [
      "Safe packaging is one of the most important steps in successful parcel delivery. Even a reliable delivery process cannot completely protect an item if it is poorly packed.",
      "First, choose a strong box that matches the size and weight of your product. Avoid using oversized boxes because extra movement inside the package can damage the item.",
      "Second, use bubble wrap, foam, or other protective materials for fragile products. Fill empty spaces so the product does not move during transportation.",
      "Third, use waterproof wrapping when necessary. Make sure the shipping label is clear, accurate, and securely attached to the outside of the package.",
      "Finally, seal the package properly and double-check the recipient's address and contact information before handing it over for delivery.",
    ],
    takeaways: [
      "Choose strong packaging materials.",
      "Protect fragile products with cushioning.",
      "Use waterproof wrapping when needed.",
      "Verify shipping labels and addresses.",
    ],
  },
  {
    id: 3,
    category: "Technology",
    title: "Why Real-Time Parcel Tracking Builds Customer Trust",
    author: "Technology Team",
    date: "May 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000&q=85",
    excerpt:
      "Explore how parcel tracking reduces uncertainty and creates a more transparent delivery experience.",
    content: [
      "One of the biggest frustrations in online shopping is not knowing where an order is. Customers often contact sellers or delivery teams simply because they have no updates about their parcels.",
      "A parcel tracking system helps solve this problem by providing delivery status updates throughout the process.",
      "Customers can check whether an order has been received, processed, dispatched, or delivered. This transparency reduces uncertainty and makes the overall experience more convenient.",
      "For businesses, tracking information can also improve communication and help delivery teams manage their operations more effectively.",
      "A reliable tracking experience is not only about showing a location. It is about keeping customers informed at every important stage.",
    ],
    takeaways: [
      "Tracking improves delivery transparency.",
      "Status updates reduce unnecessary customer inquiries.",
      "Clear communication builds long-term trust.",
    ],
  },
  {
    id: 4,
    category: "Payments",
    title: "Cash on Delivery vs Online Payment: Which is Better?",
    author: "Finance Team",
    date: "May 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000&q=85",
    excerpt:
      "Understand the advantages of cash payments and digital transactions in modern online shopping.",
    content: [
      "Payment flexibility plays an important role in the online shopping experience. In Bangladesh, Cash on Delivery remains a familiar option for many customers.",
      "Cash on Delivery allows customers to pay when they receive their products. It can make first-time buyers more comfortable because they do not need to pay before receiving an order.",
      "Online payment provides a different set of advantages. Digital transactions can make checkout faster, reduce cash handling, and simplify payment records.",
      "There is no single payment method that works perfectly for every customer. Offering multiple secure payment options can help businesses serve different customer preferences.",
      "A convenient payment experience should always prioritize transaction security, clear pricing, and reliable payment confirmation.",
    ],
    takeaways: [
      "Cash on Delivery can support customer confidence.",
      "Online payments can simplify transactions.",
      "Flexible payment options improve convenience.",
    ],
  },
  {
    id: 5,
    category: "Business Growth",
    title: "How Small Businesses Can Improve Their Delivery Experience",
    author: "Business Team",
    date: "April 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=1000&q=85",
    excerpt:
      "Practical ways for small businesses to manage orders, communicate with customers, and improve delivery operations.",
    content: [
      "For small businesses, customer experience does not end when a customer places an order. The delivery process is also an important part of the customer's overall impression of a brand.",
      "A good starting point is to maintain accurate order records. Every order should have the correct customer details, delivery address, product information, and payment status.",
      "Businesses should also communicate clearly. Customers appreciate receiving updates when an order is confirmed, dispatched, or delayed.",
      "Packaging quality, realistic delivery estimates, and a simple support process can make a significant difference.",
      "By improving these everyday processes, small businesses can create a more reliable shopping experience and build customer loyalty.",
    ],
    takeaways: [
      "Keep order information organized.",
      "Communicate delivery updates clearly.",
      "Use reliable packaging.",
      "Make customer support accessible.",
    ],
  },
  {
    id: 6,
    category: "Customer Experience",
    title: "The Importance of Reliable Delivery for Customer Satisfaction",
    author: "Customer Experience Team",
    date: "April 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&q=85",
    excerpt:
      "A reliable delivery experience can turn a one-time buyer into a returning customer.",
    content: [
      "Customers remember how a business makes them feel. A product may be excellent, but a confusing or unreliable delivery experience can negatively affect the customer's opinion of the business.",
      "Reliability means more than delivering quickly. It also means providing accurate delivery information, handling packages carefully, and communicating when unexpected situations occur.",
      "Businesses should set realistic delivery expectations and work toward meeting them consistently.",
      "When customers receive their orders safely and on time, they are more likely to trust the business and consider purchasing again.",
    ],
    takeaways: [
      "Reliability is as important as delivery speed.",
      "Accurate delivery estimates manage expectations.",
      "Good delivery experiences encourage repeat purchases.",
    ],
  },
  {
    id: 7,
    category: "Security",
    title: "Keeping Your Parcels Safe: A Guide to Secure Delivery",
    author: "Security Team",
    date: "March 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1000&q=85",
    excerpt:
      "Understand the basic practices that help protect parcels and customer information during delivery.",
    content: [
      "Parcel security is an important part of a trustworthy delivery service. Customers expect their packages to arrive safely and their personal information to remain protected.",
      "A secure process begins with accurate order information and proper parcel identification. Delivery teams should be able to identify the correct parcel and recipient.",
      "Businesses should also take care when handling customer phone numbers, addresses, and other personal information.",
      "Clear delivery confirmation procedures can help reduce confusion about whether an order has reached its intended recipient.",
      "Building trust requires consistent attention to package handling, information security, and transparent communication.",
    ],
    takeaways: [
      "Verify parcel and recipient information.",
      "Handle packages carefully.",
      "Protect customer contact information.",
      "Maintain clear delivery records.",
    ],
  },
  {
    id: 8,
    category: "Future of Logistics",
    title: "The Future of Smart Logistics and Digital Delivery Platforms",
    author: "Zap Shift Team",
    date: "March 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1000&q=85",
    excerpt:
      "Explore how digital platforms, automation, and better data management are shaping modern delivery services.",
    content: [
      "Technology is changing how businesses organize orders and manage delivery operations. Digital platforms can bring different parts of the delivery process into one organized system.",
      "Order management tools help businesses keep track of incoming orders, while digital status updates make communication easier for customers.",
      "Automation can also reduce repetitive administrative tasks and help teams manage larger numbers of orders more efficiently.",
      "In the future, better data management, intelligent route planning, and improved customer communication may make delivery operations even more efficient.",
      "The goal of a modern delivery platform should be simple: make the process easier to manage for businesses and more transparent for customers.",
    ],
    takeaways: [
      "Digital tools improve order organization.",
      "Automation can reduce repetitive work.",
      "Better data supports operational decisions.",
      "Customer transparency remains essential.",
    ],
  },
];

const Blog = () => {
  const [selectedBlog, setSelectedBlog] = useState(null);
  const carouselRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const scrollCarousel = (direction) => {
    if (!carouselRef.current) return;

    carouselRef.current.scrollBy({
      left: direction * 360,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  };
 
  useEffect(() => {
    if (!selectedBlog) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedBlog(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedBlog]);

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.5,
        delay: prefersReducedMotion ? 0 : index * 0.08,
      },
    }),
  };

  return (
    <section className="relative overflow-hidden bg-base-200/50 py-20 md:py-10">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <FaShippingFast />
            The Zap Shift Journal
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl lg:text-5xl">
            Insights That Keep
            <span className="block text-primary">
              Your Business Moving
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-base-content/65 sm:text-lg">
            Explore delivery tips, logistics insights, business strategies,
            and technology updates to make every delivery experience better.
          </p>
        </motion.div>

        {/* Carousel controls */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Latest articles
            </p>
            <p className="mt-1 text-sm text-base-content/55">
              Explore our latest insights and updates
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Previous articles"
              className="btn btn-circle btn-outline btn-primary"
            >
              <FaChevronLeft />
            </button>

            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Next articles"
              className="btn btn-circle btn-primary"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>

        {/* Blog carousel */}
        <div
          ref={carouselRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-8"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {blogs.map((blog, index) => (
            <motion.article
              key={blog.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -8, transition: { duration: 0.25 } }
              }
              className="group w-[290px] shrink-0 snap-start overflow-hidden rounded-2xl border border-base-300/70 bg-base-100 shadow-md transition-shadow duration-300 hover:shadow-2xl sm:w-[340px]"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                  {blog.category}
                </span>

                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-medium text-white">
                  <FaClock />
                  {blog.readTime}
                </div>
              </div>

              {/* Card content */}
              <div className="flex min-h-[290px] flex-col p-5 sm:p-6">
                <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-base-content/50">
                  <span className="flex items-center gap-1.5">
                    <FaCalendarAlt className="text-primary" />
                    {blog.date}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-base-content/30" />
                  <span>{blog.author}</span>
                </div>

                <h3 className="mb-3 text-lg font-bold leading-snug text-base-content transition-colors duration-300 group-hover:text-primary sm:text-xl">
                  {blog.title}
                </h3>

                <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-base-content/60">
                  {blog.excerpt}
                </p>

                <div className="mt-auto border-t border-base-300/70 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedBlog(blog)}
                    className="group/read inline-flex items-center gap-2 text-sm font-bold text-primary transition-all duration-300 hover:gap-3"
                  >
                    Read More
                    <FaArrowRight className="transition-transform duration-300 group-hover/read:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Carousel footer */}
        <div className="mt-5 flex flex-col items-center justify-between gap-4 border-t border-base-300/70 pt-6 sm:flex-row">
          <p className="text-sm text-base-content/55">
            Showing {blogs.length} articles from the Zap Shift Journal
          </p>

          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <FaTruck />
            Moving Forward, Together
          </div>
        </div>
      </div>

      {/* Article details modal */}
      <AnimatePresence>
        {selectedBlog && (
          <motion.div
            key="blog-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedBlog(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 35, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="blog-modal-title"
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-base-100 shadow-2xl"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelectedBlog(null)}
                aria-label="Close article"
                className="btn btn-circle btn-sm absolute right-4 top-4 z-10 border-0 bg-black/50 text-white hover:bg-black/75"
              >
                <FaTimes />
              </button>

              {/* Modal image */}
              <div className="relative h-56 sm:h-72">
                <img
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-8">
                  <span className="mb-3 inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-content">
                    {selectedBlog.category}
                  </span>

                  <h2
                    id="blog-modal-title"
                    className="max-w-2xl text-2xl font-extrabold leading-tight text-white sm:text-3xl"
                  >
                    {selectedBlog.title}
                  </h2>
                </div>
              </div>

              {/* Article body */}
              <div className="p-5 sm:p-8">
                <div className="mb-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-base-300 pb-5 text-sm text-base-content/60">
                  <span className="flex items-center gap-2">
                    <FaCalendarAlt className="text-primary" />
                    {selectedBlog.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <FaClock className="text-primary" />
                    {selectedBlog.readTime}
                  </span>

                  <span className="font-semibold text-base-content">
                    By {selectedBlog.author}
                  </span>
                </div>

                <div className="space-y-5">
                  {selectedBlog.content.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-sm leading-8 text-base-content/75 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Key takeaways */}
                <div className="mt-8 rounded-2xl border border-primary/15 bg-primary/5 p-5 sm:p-6">
                  <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-base-content">
                    <FaCheckCircle className="text-primary" />
                    Key Takeaways
                  </h3>

                  <ul className="space-y-3">
                    {selectedBlog.takeaways.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-relaxed text-base-content/70"
                      >
                        <FaCheckCircle className="mt-1 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Modal footer */}
                <div className="mt-8 flex flex-col justify-between gap-4 border-t border-base-300 pt-6 sm:flex-row sm:items-center">
                  <p className="text-sm text-base-content/50">
                    Thanks for reading the Zap Shift Journal.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedBlog(null)}
                    className="btn btn-primary gap-2"
                  >
                    Close Article
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Blog;
