// A simple way to handle contact without a backend
<form action="https://formspree.io/f/your-id" method="POST">
  <input type="email" name="email" placeholder="Your Email" className="border-2 border-teal-100 focus:border-teal-500 outline-none p-2 rounded" />
  <textarea name="message" className="border-2 border-teal-100 focus:border-teal-500 p-2 rounded"></textarea>
  <button type="submit" className="bg-teal-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-teal-700 transition shadow-lg shadow-teal-200">
    Send Message
  </button>
</form>