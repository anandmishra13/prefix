import React, { useState, useMemo } from "react";
import { Box, Typography, Button } from "@mui/material";
import CustomSearchBar from "../CustomSearchBar";

// Reuse RowData type from Modal or redefine here
type RowData = Record<string, string | number>;

interface ReviewStepProps {
  selectedFile: File | null;
  fileURL: string | null;
  sheetData: RowData[];
  paginatedData: RowData[];     
  currentPage: number;
  totalPages: number;           
  onPrevPage: () => void;
  onNextPage: () => void;
}

const ReviewStep: React.FC<ReviewStepProps> = ({
  selectedFile,
  fileURL,
  sheetData,
  currentPage,
  onPrevPage,
  onNextPage,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredData = useMemo<RowData[]>(() => {
    if (!searchQuery) return sheetData;
    const query = searchQuery.toLowerCase();
    return sheetData.filter((row) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(query)
      )
    );
  }, [searchQuery, sheetData]);

  const paginatedData = useMemo<RowData[]>(() => {
    const start = (currentPage - 1) * 10;
    return filteredData.slice(start, start + 10);
  }, [filteredData, currentPage]);

  const filteredTotalPages = Math.ceil(filteredData.length / 10);

  return (
    <>
      <Typography
        variant="body2"
        color="textSecondary"
        sx={{ mb: 2 }}
      >
        Review Changes in Version:&nbsp;
        <b
          style={{
            color: "#1E7CE7",
            textDecoration: "underline",
            cursor: "pointer",
            fontWeight: "400",
            fontSize: "13px",
          }}
          onClick={() => fileURL && window.open(fileURL, "_blank")}
        >
          {selectedFile?.name}
        </b>
      </Typography>

      <CustomSearchBar
        sx={{ height: 32, minHeight: 32, width: 160, mb: 2, mr: 2 }}
        value={searchQuery}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          setSearchQuery(e.target.value)
        }
      />

      <Box sx={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "12px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#F5F5F5" }}>
              {sheetData.length > 0 &&
                Object.keys(sheetData[0]).map((key) => (
                  <th key={key} style={{ textAlign: "left", padding: 10 }}>
                    {key}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, idx) => (
              <tr key={idx}>
                {Object.entries(row).map(([key, value], i, arr) => (
                  <td
                    key={key}
                    style={{
                      padding: 12,
                      color: i === arr.length - 1 ? "#047B00" : "inherit",
                    }}
                  >
                    {String(value ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Box>

      <Box
        sx={{
          mt: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="body2" color="textSecondary" fontSize="12px">
          Page {currentPage} of {filteredTotalPages}
        </Typography>
        <Box>
          <Button
            onClick={onPrevPage}
            size="small"
            variant="outlined"
            disabled={currentPage === 1}
            sx={{
              borderRadius: "6px",
              textTransform: "none",
              minWidth: "80px",
              border: "1.5px solid #D0D5DD",
              mr: 1,
              fontWeight: "600",
              color: "#344054",
            }}
          >
            Previous
          </Button>
          <Button
            onClick={onNextPage}
            size="small"
            variant="outlined"
            disabled={currentPage === filteredTotalPages}
            sx={{
              borderRadius: "6px",
              textTransform: "none",
              minWidth: "80px",
              border: "1.5px solid #D0D5DD",
              fontWeight: "600",
              color: "#344054",
            }}
          >
            Next
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default ReviewStep;
