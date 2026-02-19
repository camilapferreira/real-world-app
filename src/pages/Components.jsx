import React from "react";
import { Header } from "../presentation/UI/Header";
import { Footer } from "../presentation/UI/Footer";
import { UnauthenticatedUser } from "../presentation/UI/UnauthenticatedUser";
import { AutheticateUser } from "../presentation/UI/AutheticateUser";

function Components() {
  return (
    <>
      <Header />
      <Footer />
      <UnauthenticatedUser />
      <AutheticateUser />
    </>
  );
}

export { Components };
