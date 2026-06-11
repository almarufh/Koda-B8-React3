import { Link } from 'react-router';

export default function Navbar() {
  return (
    <div className='sticky p-[20px] gap-10 pr-4 grid grid-cols-1 md:grid-cols-2 justify-between font-Inter w-[100%] items-center bg-blue-400'>
      <div className="p-2 rounded-3xl">
        <span className='font-bold text-5xl text-white'>CuanBot.ID</span>
      </div>
      <div className='flex flex-col md:flex-row gap-5 md:gap-20 text-xl md:text-3xl font-bold text-white justify-self-start md:justify-self-end'>
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/about" className="hover:text-blue-400">About</Link>
        <Link to="/contact" className="hover:text-blue-400">Contact Us</Link>
      </div>
    </div>
  );
}