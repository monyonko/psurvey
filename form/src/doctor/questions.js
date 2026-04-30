import * as answerElements from "./choices";

export const practicioner_questions = {
    "What is your age range?": answerElements.a,
    "What is your gender?" : answerElements.b,
    "Which sector do you identify with?" :answerElements.y,
    "How long have you practised in the field": answerElements.c,
    "Do you practise as a specialist?": answerElements.ca,
    
    //for specialists
    "On a scale of 1-5, (1-worst, 5-best) how would you rate your visibility to patients who need your services?": answerElements.caa,
    "Would you be open to an application which links you to patients that need your services?":answerElements.cab,
    "Which option[s] best describes the factors that describe your hesitance to adopt the application?":answerElements.cac,
    "Which subscription would you prefer when it comes to using such an application?": answerElements.cad,
    "Do you have any fear[s] when using such an application?": answerElements.cae,
    "Which category best describes your fear[s]?": answerElements.caf,
    "Kindly elaborate on your answer":answerElements.cag,
    "Is there anything that you would like the application to consider?": answerElements.cah,
    
    //for non specialists
    "On a scale of 1 - 5, how would you rate the accessibility of medical specialist services to individuals who need them?": answerElements.d,
    "Which category best describes the shove (catalyst) that is needed to improve specialist access?": answerElements.dba,
    "Please elaborate on your choice": answerElements.da,
    "In your opinion which specialist, if any, is the most difficult to access in your region?": answerElements.db,
    "Do you offer your services on any digital platform[s] (applications where clients can book appointments)":answerElements.dbb,
    "How would you rate the service rendered by the platform?": answerElements.dbc,
    "Would you be open to an application which links you to patients in need of your services?": answerElements.dbd,
    "Which option[s] closely describes the factors that describe your hesitancy to adopt the application?":answerElements.dbe,
    "What is your preferred subscription when it comes to using such an application?":answerElements.dbf,
    "Do you have any fear[s] when operating on such an application?":answerElements.dbg,
    "Which category describes your fear[s]?":answerElements.dbh,
    "Kindly elaborate on your previous answer": answerElements.dbi,
    "Is there anything specific that you would like the application to consider?":answerElements.dbj,
    
    }
    export const practicioner_appointments = {
    "In your opinion, how would you rate the need for virtual appointments?" : answerElements.g,
    "Have you participated in any virtual medical appointment?": answerElements.h,
    //those that have participated in such
    "How would you rate your experience?": answerElements.i,
    "Were you able to achieve your goal during the virtual appointment?":answerElements.ha,
    "What sector best describes why you failed to achieve your mission?":answerElements.hb,
    "Kindly elaborate on your answer":answerElements.dc,
    "Would you recommend virtual appointments to other medical practitioners?":answerElements.hc,
    //those that would not recommend
    "Kindly elaborate on your previous choice":answerElements.hd,
    
    //those that didnt
    "Would you be open to participate in virtual appointments?":answerElements.he,
    "Which sector best describes why you would not?":answerElements.hf,
    "Do you foresee any challenge occuring in a virtual appointment?":answerElements.hg,
    "Which option best describes your fear[s]?":answerElements.hh,
    "Please elaborate on your previous choice":answerElements.dd,
    
    //everyone
    "Would you be open to an application which improves your visibility to clients who need your services?":answerElements.hi,
    "Which sector best describes your hesitancy?":answerElements.hj,
    "Kindly elaborate on your answer?": answerElements.hk,
    "Is there anything that you would like the application to consider?": answerElements.yd,
    }
    
    export const practitioner_health_files = {
        "How do you store client medical files?": answerElements.hl,
        "Do you advocate for clients having personal copies of the stored medical files?": answerElements.hm,
        "Which storage method, if any, do you advocate to clients for storing medical documents?": answerElements.l,
        "Kindly elaborate on your previous answer":answerElements.hn,
        "Is there any challenge that can be encountered upon employing your advocated method?": answerElements.m,
        "Kindly state the challenge": answerElements.md,
        "Have you dealt with patients who have medical files stored in more than one facility?":answerElements.ho,
        "On a scale of 1 - 5, how would you rate the ease of accessing medical records for the patient from different facilities?": answerElements.d,
        "In your opinion, is a store that enables a patient to securely share medical documents with a practitioner whenever in need effective?" : answerElements.ma,
        "Do you by chance have any fear[s] concerning the medical file store?" : answerElements.mb,
        "What sector best describes your fear[s]?":answerElements.hp,
        "Kindly elaborate on your answer.": answerElements.de,
        "Would you be open to an application which enables you to receive a client's medical documents prior to an appointment?":answerElements.hq,
        "Which sector best describes why you would not advocate for such?": answerElements.hr,
        "Kindly elaborate on your answer?":answerElements.hs,
        "Is there anything that you would like the application to consider?": answerElements.ht,
    }
    
    
    export const practitioner_monitoring = {
    "Have you dealt with patients who need to monitor body conditions(say blood pressure, blood sugar, etc)?": answerElements.p,
    "Which recording method did you recommend to them?": answerElements.df,
    "Have you experienced any challenge when the recording method you mentioned is employed?":answerElements.pa,
    "Which sector best describes your challenge?":answerElements.pb,
    "Kindly elaborate on your answer":answerElements.dg,
    "In your opinion, is a digital sheet that once updated by a patient can be viewed by a health practicioner, a suitable recording method?": answerElements.mc,
    "Kindly expound on your previous choice.": answerElements.dh,
    "Would you be open to an application which enables you to view a client's recording sheet realtime and advise on what to do when certain limits are hit?":answerElements.pc,
    "Which sector best describes why you would not advocate for such?":answerElements.pd,
    "Kindly elaborate on your answer?":answerElements.pe,
    "Is there anything that you would like the application to consider?":answerElements.pf,
    
    }
    export const practitioner_services = {
        "Do you offer private consultation?": answerElements.haa,
        "If you answered yes to the previous session, what consultation method do you use?": answerElements.z,
        "Would you be open to a platform which connects you to individuals in need of your services?": answerElements.hab,
        "What concern[s], if any, would you like the platform to consider?": answerElements.di
    }
    