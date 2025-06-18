import React, { useState, useMemo } from "react";
import { Box, Typography, Button } from "@mui/material";
import CustomSearchBar from "../CustomSearchBar";

const ReviewStep = ({
  selectedFile,
  fileURL,
  sheetData,
  currentPage,
  onPrevPage,
  onNextPage,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: any) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = useMemo(() => {
    if (!searchQuery) return sheetData;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return sheetData.filter((row: any) =>
      Object.values(row).some((value) =>
        String(value).toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    );
  }, [searchQuery, sheetData]);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * 10;
    return filteredData.slice(start, start + 10);
  }, [filteredData, currentPage]);

  const filteredTotalPages = Math.ceil(filteredData.length / 10);

  return (
    <>
      <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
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
        sx={{
          height: 32,
          minHeight: 32,
          width: 160,
          marginBottom: 16,
          marginRight: 14,
        }}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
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
              {Object.keys(sheetData[0]).map((key: string) => (
                <th key={key} style={{ textAlign: "left", padding: 10 }}>
                  {key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              paginatedData.map((row: any, idx: number) => (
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
              ))
            }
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
