import React, { Suspense } from 'react';


const App = () => {

  const ProfileApp = React.lazy(() => import('profile/ProfileApp'));
  return (
    <div>
      <h1>Host Application</h1>
      <p>Microfrontends will be mounted below:</p>
      <hr />
     
      <Suspense fallback={<div>Loading Profile...</div>}>
        <ProfileApp />
      </Suspense>
    </div>
  );
};

export default App;