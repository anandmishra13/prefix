import { Box, Typography, Button } from "@mui/material";

const ReviewStep = ({ selectedFile, fileURL, sheetData, paginatedData, currentPage, totalPages, onPrevPage, onNextPage }: any) => (
  <>
    <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
      Review Changes in Version:&nbsp;
      <b
        style={{ color: "#1E7CE7", textDecoration: "underline", cursor: "pointer", fontWeight:"400", fontSize:"13px" }}
        onClick={() => fileURL && window.open(fileURL, "_blank")}
      >
        {selectedFile?.name}
      </b>
    </Typography>

    <Box sx={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
        <thead>
          <tr style={{ backgroundColor: "#F5F5F5" }}>
            {Object.keys(sheetData[0]).map((key: string) => (
              <th key={key} style={{ textAlign: "left", padding: 10 }}>{key}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row: any, idx: number) => (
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

    <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Typography variant="body2" color="textSecondary" fontSize="12px">
        Page {currentPage} of {totalPages}
      </Typography>
      <Box>
        <Button onClick={onPrevPage} size="small" variant="outlined" disabled={currentPage === 1}  
         sx={{
              borderRadius: "6px",
              textTransform: "none",
              minWidth: "80px",
              border: "1.5px solid #D0D5DD",
              mr: 1,
              fontWeight: "600",
              color: "#344054"
            }}>
          Previous
        </Button>
        <Button onClick={onNextPage} size="small" variant="outlined" disabled={currentPage === totalPages}
          sx={{
               borderRadius: "6px",
               textTransform: "none",
               minWidth: "80px",
               border: "1.5px solid #D0D5DD",
               fontWeight: "600",
               color: "#344054"
             }}>
          Next
        </Button>
      </Box>
    </Box>
  </>
);

export default ReviewStep;
