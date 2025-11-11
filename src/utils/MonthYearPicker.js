import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";

const Wrapper = styled.div`
  position: relative;
  width: 220px;
`;

const InputContainer = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 6px 10px;
  background: #fff;
`;

const Input = styled.input`
  border: none;
  outline: none;
  width: 100%;
  font-size: 14px;
  cursor: pointer;
`;

const Icon = styled.span`
  margin-left: 6px;
  cursor: pointer;
  font-size: 16px;
  user-select: none;
`;

const Dropdown = styled.div`
  position: absolute;
  top: 110%;
  left: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 12px;
  z-index: 1000;
  width: 100%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
`;

const ScrollList = styled.div`
  max-height: 100px;
  overflow-y: auto;
  border: 1px solid #eee;
  border-radius: 4px;
  width: 45%;
  text-align: center;
  font-size: 14px;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 10px;
`;

const ListItem = styled.div`
  padding: 6px 0;
  cursor: pointer;
  background: ${({ selected }) => (selected ? "#1890ff" : "transparent")};
  color: ${({ selected }) => (selected ? "#fff" : "#000")};
  &:hover {
    background: #1890ff;
    color: white;
  }
`;

const ButtonRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
`;

const Button = styled.button`
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  font-weight: 500;
  color: #fff;
  background: ${({ disabled }) => (disabled ? "#ccc" : "#1890ff")};
  margin-left: 10px;
`;
const CButton = styled.button`
  padding: 6px 12px;
  border: none;
  border-radius: 4px;
  cursor: ${({ disabled }) => (disabled ? "not-allowed" : "pointer")};
  font-weight: 500;
  color: #fff;
  background: ${({ disabled }) => (disabled ? "#ccc" : "#1890ff")};
  margin-left: 10px;
`;
export default function MonthYearPicker({ onDateChange }) {
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

  const months = Array.from({ length: 12 }, (_, i) =>
    String(i + 1).padStart(2, "0")
  );
  const years = Array.from({ length: 30 }, (_, i) => String(2000 + i));

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMonthSelect = (month) => {
    setSelectedMonth(month);
    if (month && selectedYear) onDateChange(`${month}/${selectedYear}`);
  };

  const handleYearSelect = (year) => {
    setSelectedYear(year);
    if (selectedMonth && year) onDateChange(`${selectedMonth}/${year}`);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    setSelectedMonth("");
    setSelectedYear("");
    onDateChange(null);
    setOpen(false);
  };

  const handleSave = () => setOpen(false);

  return (
    <Wrapper ref={wrapperRef}>
      <InputContainer onClick={() => setOpen(!open)}>
        <Input
          type="text"
          readOnly
          placeholder="MM/YYYY"
          value={
            selectedMonth && selectedYear
              ? `${selectedMonth}/${selectedYear}`
              : ""
          }
        />
        {selectedMonth && selectedYear && (
          <Icon title="Clear" onClick={handleClear}>
            ❌
          </Icon>
        )}
        <Icon title="Calendar">📅</Icon>
      </InputContainer>

      {open && (
        <Dropdown>
          <Row>
            <ScrollList>
              {months.map((m) => (
                <ListItem
                  key={m}
                  selected={m === selectedMonth}
                  onClick={() => handleMonthSelect(m)}
                >
                  {m}
                </ListItem>
              ))}
            </ScrollList>
            <ScrollList>
              {years.map((y) => (
                <ListItem
                  key={y}
                  selected={y === selectedYear}
                  onClick={() => handleYearSelect(y)}
                >
                  {y}
                </ListItem>
              ))}
            </ScrollList>
          </Row>

          <ButtonRow>
            <Button
              onClick={handleClear}
             
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!selectedMonth || !selectedYear}
            >
              Save
            </Button>
          </ButtonRow>
        </Dropdown>
      )}
    </Wrapper>
  );
}
