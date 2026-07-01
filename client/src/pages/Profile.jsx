import React from "react";

export default function Profile({ user }) {
  if (!user) return <div style={{padding:32}}>No user data found.</div>;
  return (
    <section className="profile-page" style={{maxWidth:480,margin:"40px auto",background:"#1e293b",borderRadius:18,padding:32,boxShadow:"0 2px 16px 0 rgba(80,200,255,0.08)"}}>
      <h2 style={{color:'#38bdf8',marginBottom:24}}>Profile</h2>
      <div style={{display:'flex',alignItems:'center',gap:24,marginBottom:32}}>
      <img src={user.profilePic || user.photo || ("https://ui-avatars.com/api/?name="+encodeURIComponent(user.name||"U"))}
             alt="Profile" style={{width:96,height:96,borderRadius:'50%',objectFit:'cover',border:'2px solid #38bdf8'}} />
        <div>
          <div style={{fontWeight:600,fontSize:'1.25rem',color:'#fff'}}>{user.name}</div>
          <div style={{color:'#b8e0ff',fontSize:'1.05rem'}}>{user.email}</div>
          <div style={{color:'#b8e0ff',fontSize:'1.05rem'}}>{user.phone}</div>
        </div>
      </div>
      <div style={{color:'#b8e0ff',fontSize:'1.05rem'}}>
        <strong>Full Name:</strong> {user.name}<br/>
        <strong>Email:</strong> {user.email}<br/>
        <strong>Phone:</strong> {user.phone}<br/>
      </div>
    </section>
  );
}
