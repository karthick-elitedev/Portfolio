  import AboutImg from "../assets/About.png"

 export default function about(){
    return <section className="flex flex-col md:flex-row bg-primary px-5" id='about'>
        <div className="md:w-full">
            <img src={AboutImg} alt="About banner"/>
        </div>
        <div className="flex  md:w-full text-white font-Hero justify-center">
            <div className="flex flex-col justify-center">
                <h1 className="text-2xl border-b-2 w-[100px]">About me</h1>
                <p className="py-2">*Strong knowledge in Java programming with hands-on experience in Full Stack development.</p>
                <p className="py-2">*Familiar with Spring Boot framework and basic usage of JDBC and JPA for data persistence. </p>
                <p className="py-2">*Experience in developing and integrating RESTful APIs using HTTP protocol and JSON.</p>
                <p className="py-2">*Working knowledge of MySQL database and basic SQL queries.</p>
                <p className="py-2">*Involved in SAP transport (TR) movement, monitoring and S/4 HANA configuration.  </p>
            </div>
        </div>
    </section>
 }