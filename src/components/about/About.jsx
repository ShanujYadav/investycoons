import React from "react";

const About = () => {
  return (
    <div className="bg-gray-100 text-gray-800 py-12 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 my-6">
          Welcome to <span className="text-green-600">INVESTYCOONS</span>
        </h1>
        <p className="text-lg leading-relaxed">
          Where Real Estate is all about Real Deals & Real Advice
        </p>
      </div>
      <section className="p-4">
        <p className="text-gray-700">
          At INVESTYCOONS, we don't just build homes or sell properties; we craft dreams, build communities,
          and create lasting legacies. As a trusted name in the real estate industry, we pride ourselves on
          turning visions into reality by delivering exceptional quality and unmatched service.
        </p>
      </section>
      <section className="p-4">
        <p className="text-gray-700">
          Founded with a passion for excellence and a commitment to integrity, our journey has been one of
          growth, innovation, and customer trust. Whether you're looking for your first home, a lucrative
          investment, or commercial spaces that inspire growth, we are here to guide you every step of the
          way.
        </p>
      </section>

      <div className="max-w-5xl mx-auto mt-10 space-y-8">
        <section className="p-6">
          <h2 className="text-2xl font-semibold text-green-600 mb-4">Who We Are</h2>
          <p className="text-gray-700">
            With a dedicated team of experienced professionals and a deep understanding of the real estate
            market, we specialize in offering bespoke solutions tailored to meet the unique needs of every client.
            Our expertise spans residential, commercial, and industrial projects, ensuring a wide spectrum of
            offerings to cater to diverse requirements.
          </p>
          <p className="text-gray-700 mt-4">
            We believe in transparency, trust, and a customer-first approach. At Investycoons, every
            project we undertake is a testament to our unwavering commitment to quality and timely delivery.
          </p>
        </section>

        <section className="p-6 ">
          <h2 className="text-2xl font-semibold text-green-600 mb-4">Our Mission</h2>
          <p className="text-gray-700">
            To redefine real estate by delivering innovative, sustainable, and value-driven solutions that enhance
            lifestyles and build stronger communities.
          </p>
          <p className="text-gray-700 mt-4 ">
            To become a benchmark in the real estate industry by consistently exceeding expectations, fostering
            long-term relationships, and contributing to the growth and prosperity of the regions we serve.
          </p>
        </section>

        <section className="p-6">
          <h2 className="text-2xl font-semibold text-green-600 mb-4">Why Choose Us?</h2>
          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li><strong>Customer-Centric Approach:</strong>Your needs are our top priority. We listen, understand, and deliver
              beyond expectations</li>
            <li><strong>Unmatched Expertise:</strong>  Our team combines industry knowledge with innovative thinking to provide
              the best solutions. </li>
            <li><strong>Quality Assurance:</strong>Every property we develop reflects our commitment to the highest standards of
              quality and craftsmanship. </li>
            <li><strong>Sustainability Focus:</strong> We aim to create developments that are not just modern but also eco-friendly
              and sustainable.</li>
          </ul>
        </section>

        <section className="p-6">
          <h2 className="text-2xl font-semibold text-green-600 mb-4">What Sets Us Apart?</h2>
          <p className="text-gray-700">
            At INVESTYCOONS, we don’t just deal in properties; we deal in trust. Our client-focused ethos,
            combined with cutting-edge technology and ethical practices, allows us to create value for everyone
            we work with. From property seekers to investors, our goal is to build relationships that last a
            lifetime.
          </p>
          <p className="text-gray-700 mt-6">
            Feel free to adapt this description to better reflect your company’s unique values and identity! Let
            me know if you'd like me to tweak or add anything further.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;