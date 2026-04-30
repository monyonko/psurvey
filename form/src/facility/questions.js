import * as answerElements from './choices';

const facility_questions = {
    "What is your area of specialization?" : answerElements.a,
    "How long has the facility been in operation?" : answerElements.b,
    "Which medium, if any, have you employed in channeling customers to your facility?" : answerElements.fa,
    "How would you rate the success of the established methods?" : answerElements.w,
    "On a scale of 1 - 5, how would you rate the accessibility of your services to individuals who need them?": answerElements.d,
    "Kindly expound on your previous choice." : answerElements.fc,
    "Are you open to increasing visibility via a mobile application which allows you to offer services to those in need?": answerElements.y,
    "Which category best defines your hesitation to adopt the application?": answerElements.aa,
    "Kindly elaborate on your previous choice":answerElements.fb,
    "What amount, if any, would you be willing to pay for the service per annum?" : answerElements.fd,
    "Which subscription plan, if any, would you prefer to use to get the service?" : answerElements.za,
    }
    const facility_appointments = {
    "What is the average nature of your appointments?" : answerElements.f,
    "In your opinion how would you rate the need for virtual appointments?": answerElements.g,
    "Have you participated in any virtual medical appointment?": answerElements.y6, 
    "How would you rate your experience?": answerElements.i,
    "Were you able to achieve all that you had planned to achieve during your virtual appointment?": answerElements.ga,
    "What sector best describes why you failed to achieve your mission?": answerElements.gb,
    "Kindly elaborate on your answer":answerElements.gc,
    "Would you recommend virtual appointments to other facility owners?": answerElements.gd,
    //those that would not recommend
    "Kindly elaborate on why you would not recommend it":answerElements.ge,
    
    //those that didnt
    "Would you be open to participate in virtual appointments?":answerElements.gf,
    "Which sector best describes why you would not?":answerElements.gg,
    "Do you foresee any challenge occuring in a virtual appointment?":answerElements.gh,
    "Which option best describes your fear[s]?":answerElements.gi,
    "Please elaborate on your answer":answerElements.gj,
    
    //everyone
    "Would you be open to an application which allows clients who need your services to book virtual appointments on your calendar?": answerElements.gk,
    "Which sector best describes why you would be hesitant?":answerElements.gl,
    "Kindly elaborate on your answer?":answerElements.gm,
    "Is there anything that you would like the application to consider?": answerElements.gn

    }
    
    const facility_health_files = {
        "How do you store client medical files?": answerElements.p,
        "Do you advocate for client storing copies of their documents?": answerElements.pa,
        "Which storage method, if any, do you advocate to the client for storing medical documents?": answerElements.l,
        "Is there any challenge that can be encountered upon employing your advocated method?":  answerElements.y2,
        "Kindly elaborate on your previous answer": answerElements.y5,
        "Have you dealt with patients who have medical files stored in more than one facility?":answerElements.y7,
        "On a scale of 1 - 5, how would you rate the ease of accessing medical records for the patient from different facilities?": answerElements.d,
        "In your opinion, is a store that enables a patient to store and securely share medical documents to a facility whenever in need effective?" : answerElements.y3,
        "Kindly elaborate on your answer": answerElements.fg,
        "Do you by chance have any fear[s] concerning the medical file store?" : answerElements.m,
        "What sector best describes your fear[s]?":answerElements.pc,
        "Kindly elaborate on your answer.": answerElements.y4,
        "Would you be open to an application which enables you to receive a client's medical documents prior to an appointment?":answerElements.pd,
        "Which sector best describes why you would not advocate for such?":answerElements.pe,
        "Kindly elaborate on your answer?":answerElements.pf,
        "Is there anything that you would like the application to consider?":answerElements.pg,
    }
    
    const facility_services = {
        "Would you be open to a platform which increases your visibility to individuals in need of your services?": answerElements.h,
        "Which sector best describes your answer?": answerElements.ha,
        "Kindly elaborate on your answer":answerElements.hb,
        "What concern[s], if any, would you like the aforementioned platform to consider?": answerElements.hc
    }
    export {facility_appointments, facility_health_files, facility_services, facility_questions};