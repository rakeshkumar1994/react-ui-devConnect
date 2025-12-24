import React from "react";
import { Box, AppBar, Toolbar, styled, Stack, Button } from "@mui/material";
import adminmartLogo from "src/assets/images/logos/logo-adminmart.svg";
import { IconLifebuoy, IconGift, IconBriefcase } from "@tabler/icons-react";
import { Typography } from "@mui/material";
import { Link } from "react-router";
import LivePreviewDropdown from "./LivePreviewDropdown";
import { Icon } from "@iconify/react";

const Topbar = (props) => {
  const AppBarStyled = styled(AppBar)(({ theme }) => ({
    boxShadow: "none",
    background: "linear-gradient(90deg,#001138,#001e66)",
    justifyContent: "center",
    [theme.breakpoints.up("lg")]: {
      minHeight: "72px",
    },
    zIndex: 9,
  }));
  const ToolbarStyled = styled(Toolbar)(({ theme }) => ({
    width: "100%",
    color: theme.palette.text.secondary,
  }));

  const GhostButton = styled(Button)(({ theme }) => ({
    color: theme.palette.primary.contrastText,
    backgroundColor: "#ffffff00",
    boxShadow: "none",
    borderRadius: "7px",
    fontWeight: 400,
    "&:hover": {
      backgroundColor: theme.palette.primary.main,
    },
    "& .MuiButton-startIcon": {
      marginRight: "4px",
    },
  }));

  return (
    <AppBarStyled position="sticky" color="default">
      <ToolbarStyled
        sx={{
          padding: "16px 24px",
          justifyContent: "space-between",
          flexDirection: { md: "row", xs: "column" },
          gap: "16px",
          display: { md: "flex" },
        }}
      >
        <Stack
          spacing={{ xs: 1, sm: 2.5 }}
          direction="row"
          useFlexGap
          sx={{
            alignItems: "center",
            display: { xs: "none", md: "flex" },
          }}
        >
          <Link to="/" style={{ display: "flex" }}>
            {/* <img src={adminmartLogo} width={150} alt="logo" /> */}
            DevConnect
          </Link>
          <Stack
            direction="row"
            sx={{
              gap: "16px",
              paddingLeft: "20px",
              borderLeft: "1px solid rgba(255,255,255,.4)",
              display: { xs: "none", lg: "flex" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Link
                to="https://adminmart.com/support/"
                style={{ display: "flex", height: "fit-content" }}
                target="_blank"
              >
                <GhostButton
                  sx={{
                    gap: "8px",
                    padding: "0",
                    fontSize: "16px",
                    ":hover": {
                      color: "#5d87ff",
                      backgroundColor: "transparent",
                    },
                  }}
                >
                  <Icon icon="solar:question-circle-linear" width={20} />
                  Help
                </GhostButton>
              </Link>
            </Box>
          </Stack>
        </Stack>

        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            flexDirection: { md: "row", xs: "column" },
            gap: "16px",
            display: { md: "flex" },
          }}
        >
          {/* <DropdownMenu/> */}

          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              flexDirection: { md: "row", xs: "column" },
              gap: "10px",
              display: { md: "flex" },
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                gap: "10px",
              }}
            >
              {/* <LivePreviewDropdown />

              <Button
                sx={{
                  gap: "8px",
                  borderRadius: "4px",
                  backgroundColor: "#3772ff",
                  fontSize: "16px",
                  ":hover": { backgroundColor: "#5d87ff" },
                }}
                variant="contained"
                href="https://adminmart.com/product/modernize-react-mui-dashboard-theme/?ref=56"
                target="_blank"
              >
                <Icon icon="solar:crown-linear" width={18} />
                Get Pro
              </Button> */}
            </Stack>
          </Stack>
        </Stack>
      </ToolbarStyled>
    </AppBarStyled>
  );
};

export default Topbar;
