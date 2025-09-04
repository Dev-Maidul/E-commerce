import React from "react";
import Container from "../Container";
import { FaAngleDown, FaTruckFast } from "react-icons/fa6";

function TopHeader() {
  return (
    <div className="bg-[#010f1c] text-gray-200">
      <Container className="py-4">
        <div className="flex items-center justify-between py-2">
          <p className="w-full md:w-auto text-xl flex items-center justify-center md:justify-normal font-medium py-1 gap-1 ">
            <FaTruckFast className="text-[#ffb342] text-2xl mr-1" />
            Express shipping on orders $300
          </p>
          <div className="hidden md:inline-flex items-center text-sm text-white">
            <p className="flex items-center justify-center gap-x-1 border-r-[1px] border-r-white px-4 text-white text-lg">
              English <FaAngleDown />
            </p>
            <p className="flex items-center justify-center gap-x-1 border-r-[1px] border-r-white px-4 text-white text-lg">
              USD <FaAngleDown />
            </p>
            <p className="flex items-center justify-center gap-x-1  px-4 text-white text-lg">
              Settings <FaAngleDown />
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default TopHeader;
