import HeroImg from '../assets/dev10.jpg';
import { AiOutlineLinkedin, AiOutlineInstagram, AiOutlineFacebook } from "react-icons/ai";

export default function Hero() {

    const config={
        social:{
            linkedin:'http://linkedin.com/in/karthick-ganapathy-b6ab373ab',
            instagram:'https://www.instagram.com/i_am_karthickk_?igsh=MTJ3bmJ6anlheGdqZA%3D%3D&utm_source=qr'
        }
    }
    return <section className='flex flex-col md:flex-row px-10 py-32 bg-secondary justify-center' id='hero'>
        <div className='md:w-1/2 flex flex-col'>
            <h1 className=' text-6xl font-Hero'> Hi,<br/> I'm Karthick
                <p className='text-2xl'>I'm a Full Stack Developer</p>
                
            </h1>
            <p>Gst API Developer | Wep Application</p>
             <div className='flex py-3'>
            <a target='_blank' rel="noreferrer" href={config.social.linkedin} className='hover:text-violet-700'><AiOutlineLinkedin size={30}/></a>
            <a target='_blank' rel="noreferrer" href={config.social.instagram} className='hover:text-violet-700'><AiOutlineInstagram size={30} /></a>
            <a target='_blank' href='#linkedin' className='hover:text-violet-700'><AiOutlineFacebook size={30}/></a>
        </div>
        </div>
    <img className='md:w-1/3' src={HeroImg} alt='Hero banner' />
    </section>
}