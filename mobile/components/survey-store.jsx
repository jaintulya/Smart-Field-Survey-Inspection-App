let surveys=[{site:'Green Valley Estate',client:'Apex Developers',description:'Site inspection for foundation',priority:'High',date:'Today, 10:30 AM',photo:'',contact:'9876543210',location:{lat:28.6139,lng:77.209},notes:'Check foundation depth',submitted:false},{site:'North Gate Warehouse',client:'Kumar Logistics',description:'Warehouse structural audit',priority:'Medium',date:'Today, 09:15 AM',photo:'',contact:'',location:null,notes:'',submitted:false}];

let draftAttachments={photo:null,location:null,contact:null,contactName:''};
let profilePicture=null;

export const getSurveys=()=>surveys;
export const addSurvey=(survey)=>{surveys=[{...survey,submitted:false},...surveys];clearDraftAttachments()};
export const updateSurvey=(index,updates)=>{if(surveys[index])Object.assign(surveys[index],updates)};
export const removeSurvey=(index)=>{if(surveys[index])surveys=surveys.filter((_,i)=>i!==index)};
export const clearAllSurveys=()=>{surveys=[]};

export const getDraftAttachments=()=>draftAttachments;
export const setDraftAttachment=(key,value)=>{draftAttachments[key]=value};
export const clearDraftAttachments=()=>{draftAttachments={photo:null,location:null,contact:null,contactName:''}};

export const getProfilePicture=()=>profilePicture;
export const setProfilePicture=(uri)=>{profilePicture=uri};
