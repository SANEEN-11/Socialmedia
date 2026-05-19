import React from 'react';

import PropTypes from 'prop-types';

const UserProfileImage=props=>{
    return null;
};

UserProfileImage.propTypes={
    profileImage:PropTypes.string.isrequired,
    imageDimensions:PropTypes.number.isRequired
};


export default UserProfileImage;
