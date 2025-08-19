// ParentComponent.jsx
import React from 'react';
import ClassList from './ClassList';
import classInfo from '../../public/oquvchilar.json';

const ParentComponent = () => {
  return <ClassList classInfo={classInfo} />;
};

export default ParentComponent;
