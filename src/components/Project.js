import webSite1 from '../assets/GST1.jpg';
import webSite2 from '../assets/about.jpg';
import webSite3 from '../assets/SAP.png';
export default function Project(){
    return <section className='flex flex-col px-5 py-20 justify-center bg-secondary text-black' id='project'>
        <div className="w-full">
                <div className="flex flex-col px-10 font-Hero">
                    <h1 className="text-4xl border-b-4 border-secondary w-[120px]">Projects</h1>
                    <p className='py-5'>Successfully designed and implemented secure backend services for government applications, thus improving data integrity and security in financial transactions</p>
                </div>
        </div>
        <div className="w-full py-10">
             <div className='flex flex-col md:flex-row px-10 gap-28'>
                <div className='relative'>
                    <img className='h-[200px] w-[500px]' src={webSite1} alt='Project Banner'/>
                    <div className='project-hover'>
                        <p className='font-Hero text-center px-5 py-24 text-white'>GST API integrating & Develop</p>
                    </div>
                </div>
                <div className='relative'>
                    <img className='h-[200px] w-[500px]'src={webSite2} alt='Project2 Banner'/>
                    <div className='project-hover'>
                        <p className='font-Hero text-center px-5 py-24 text-white'>Issue Tracking Applications</p>
                    </div>
                </div>
                <div className='relative'> 
                    <img className='h-[200px] w-[500px]'src={webSite3} alt='Project3 Banner'/>
                    <div className='project-hover'>
                        <p className='font-Hero text-center px-5 py-24 text-white'>SAP thrid party integrating</p>
                    </div>
                </div>
             </div>   
        </div>
    </section>
}