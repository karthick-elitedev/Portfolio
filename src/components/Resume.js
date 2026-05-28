  import ResumeImg from "../assets/resum.avif"

 export default function resume(){

    const config ={
        link:'https://drive.google.com/file/d/1gE3txz62IZqCxF3D890laM8sbEqVUBFO/view?usp=drive_link'
    }
    return <section className="flex flex-col md:flex-row bg-primary px-5" id='resume'>
        <div className=" py-5 md:w-full flex justify-center md:justify-end">
            <img className="w-[250px]" src={ResumeImg} alt="Resume banner"/>
        </div>
        <div className="flex  md:w-full text-white font-Hero px-24">
            <div className="flex flex-col justify-center py-5">
                <h1 className="text-2xl border-b-2 w-[80px]">Resume</h1>
                <p className="py-2">You can view my Resume </p>
                <a className="btn" href={config.link} target="_blank" rel="noopener noreferrer">
                Download
                </a>
            </div>
        </div>
    </section>
 }